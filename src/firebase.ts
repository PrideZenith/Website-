import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { PortfolioCategory } from './data/pzeData';

export const ROOT_ADMIN_EMAIL = 'pridezenithenterprises@gmail.com';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export interface RemotePortfolioPhoto {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  description: string;
  imageUrl: string;
  createdBy: string;
  createdAtMs: number;
}

export interface RemoteClientLogo {
  id: string;
  name: string;
  sector?: string;
  logoUrl: string;
  createdBy: string;
  createdAtMs: number;
}

export interface RemoteMediaStore {
  portfolioPhotos: RemotePortfolioPhoto[];
  featuredLocationPhotos: Record<string, string>;
  clientLogos: RemoteClientLogo[];
}

export const EMPTY_REMOTE_MEDIA_STORE: RemoteMediaStore = {
  portfolioPhotos: [],
  featuredLocationPhotos: {},
  clientLogos: [],
};

export const SAFE_IMAGE_URL_RE =
  /^(https:\/\/[^\s]+|data:image\/(jpeg|jpg|png|webp|gif);base64,[A-Za-z0-9+/=]+)$/;

export const ALLOWED_CATEGORIES: ReadonlyArray<Exclude<PortfolioCategory, 'All'>> = [
  'Railway LED Flanges',
  'Station Branding',
  'Unipoles',
  'Outdoor Hoardings',
  'Glow Sign Boards',
  'Transit Advertising',
  'Highway Advertising',
];

export function isRootAdminUser(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === ROOT_ADMIN_EMAIL.toLowerCase()
  );
}

export async function checkIsAdminUser(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (isRootAdminUser(user)) return true;

  const path = `admins/${user.uid}`;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch (error) {
    // Non-admin users may receive permission-denied; treat cleanly as non-admin
    const msg = error instanceof Error ? error.message : String(error);
    if (msg.includes('permission-denied') || msg.includes('Missing or insufficient permissions')) {
      return false;
    }
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchPublicMediaStore(): Promise<RemoteMediaStore> {
  try {
    const [portfolioSnap, locationsSnap, logosSnap] = await Promise.all([
      getDocs(query(collection(db, 'portfolioPhotos'), orderBy('createdAt', 'desc'), limit(50))),
      getDocs(query(collection(db, 'featuredLocationPhotos'), limit(50))),
      getDocs(query(collection(db, 'clientLogos'), orderBy('createdAt', 'desc'), limit(50))),
    ]);

    const portfolioPhotos: RemotePortfolioPhoto[] = [];
    portfolioSnap.forEach((docSnap) => {
      const data = docSnap.data();
      if (
        typeof data.title === 'string' &&
        typeof data.category === 'string' &&
        ALLOWED_CATEGORIES.includes(data.category as Exclude<PortfolioCategory, 'All'>) &&
        typeof data.location === 'string' &&
        typeof data.description === 'string' &&
        typeof data.imageUrl === 'string' &&
        SAFE_IMAGE_URL_RE.test(data.imageUrl) &&
        typeof data.createdBy === 'string'
      ) {
        portfolioPhotos.push({
          id: docSnap.id,
          title: data.title,
          category: data.category as Exclude<PortfolioCategory, 'All'>,
          location: data.location,
          description: data.description,
          imageUrl: data.imageUrl,
          createdBy: data.createdBy,
          createdAtMs:
            typeof data.createdAt?.toMillis === 'function' ? data.createdAt.toMillis() : Date.now(),
        });
      }
    });

    const featuredLocationPhotos: Record<string, string> = {};
    locationsSnap.forEach((docSnap) => {
      const data = docSnap.data();
      if (typeof data.imageUrl === 'string' && SAFE_IMAGE_URL_RE.test(data.imageUrl)) {
        featuredLocationPhotos[docSnap.id] = data.imageUrl;
      }
    });

    const clientLogos: RemoteClientLogo[] = [];
    logosSnap.forEach((docSnap) => {
      const data = docSnap.data();
      if (
        typeof data.name === 'string' &&
        typeof data.logoUrl === 'string' &&
        SAFE_IMAGE_URL_RE.test(data.logoUrl) &&
        typeof data.createdBy === 'string'
      ) {
        clientLogos.push({
          id: docSnap.id,
          name: data.name,
          sector: typeof data.sector === 'string' && data.sector ? data.sector : undefined,
          logoUrl: data.logoUrl,
          createdBy: data.createdBy,
          createdAtMs:
            typeof data.createdAt?.toMillis === 'function' ? data.createdAt.toMillis() : Date.now(),
        });
      }
    });

    return { portfolioPhotos, featuredLocationPhotos, clientLogos };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'portfolioPhotos');
  }
}

export async function addPortfolioPhotoDoc(input: {
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  description: string;
  imageUrl: string;
}): Promise<RemotePortfolioPhoto> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin sign-in is required.');

  const cleanTitle = input.title.trim().slice(0, 120);
  const cleanLocation = input.location.trim().slice(0, 120);
  const cleanDescription = input.description.trim().slice(0, 400);
  const cleanUrl = input.imageUrl.trim();

  if (cleanTitle.length < 2 || cleanLocation.length < 2) {
    throw new Error('Title and location must be at least 2 characters.');
  }
  if (!ALLOWED_CATEGORIES.includes(input.category)) {
    throw new Error('Invalid portfolio category.');
  }
  if (cleanUrl.length > 250000 || !SAFE_IMAGE_URL_RE.test(cleanUrl)) {
    throw new Error('Image must be a valid HTTPS URL or compressed image under 250 KB.');
  }

  try {
    const docRef = await addDoc(collection(db, 'portfolioPhotos'), {
      title: cleanTitle,
      category: input.category,
      location: cleanLocation,
      description: cleanDescription,
      imageUrl: cleanUrl,
      createdBy: uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return {
      id: docRef.id,
      title: cleanTitle,
      category: input.category,
      location: cleanLocation,
      description: cleanDescription,
      imageUrl: cleanUrl,
      createdBy: uid,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'portfolioPhotos');
  }
}

export async function deletePortfolioPhotoDoc(photoId: string): Promise<void> {
  const path = `portfolioPhotos/${photoId}`;
  try {
    await deleteDoc(doc(db, 'portfolioPhotos', photoId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function setFeaturedLocationPhotoDoc(
  locationId: string,
  imageUrl: string
): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin sign-in is required.');

  const cleanId = locationId.trim();
  const cleanUrl = imageUrl.trim();
  if (!/^[a-zA-Z0-9_-]{2,80}$/.test(cleanId)) {
    throw new Error('Invalid location identifier.');
  }
  if (cleanUrl.length > 250000 || !SAFE_IMAGE_URL_RE.test(cleanUrl)) {
    throw new Error('Image must be a valid HTTPS URL or compressed image under 250 KB.');
  }

  const path = `featuredLocationPhotos/${cleanId}`;
  try {
    await setDoc(doc(db, 'featuredLocationPhotos', cleanId), {
      locationId: cleanId,
      imageUrl: cleanUrl,
      updatedBy: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteFeaturedLocationPhotoDoc(locationId: string): Promise<void> {
  const path = `featuredLocationPhotos/${locationId}`;
  try {
    await deleteDoc(doc(db, 'featuredLocationPhotos', locationId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function addClientLogoDoc(input: {
  name: string;
  sector?: string;
  logoUrl: string;
}): Promise<RemoteClientLogo> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Admin sign-in is required.');

  const cleanName = input.name.trim().slice(0, 80);
  const cleanSector = input.sector?.trim().slice(0, 80);
  const cleanUrl = input.logoUrl.trim();

  if (cleanName.length < 2) {
    throw new Error('Brand name must be at least 2 characters.');
  }
  if (cleanUrl.length > 100000 || !SAFE_IMAGE_URL_RE.test(cleanUrl)) {
    throw new Error('Logo must be a valid HTTPS URL or compressed image under 100 KB.');
  }

  const payload: Record<string, unknown> = {
    name: cleanName,
    logoUrl: cleanUrl,
    createdBy: uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (cleanSector) {
    payload.sector = cleanSector;
  }

  try {
    const docRef = await addDoc(collection(db, 'clientLogos'), payload);
    return {
      id: docRef.id,
      name: cleanName,
      sector: cleanSector || undefined,
      logoUrl: cleanUrl,
      createdBy: uid,
      createdAtMs: Date.now(),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, 'clientLogos');
  }
}

export async function deleteClientLogoDoc(logoId: string): Promise<void> {
  const path = `clientLogos/${logoId}`;
  try {
    await deleteDoc(doc(db, 'clientLogos', logoId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
