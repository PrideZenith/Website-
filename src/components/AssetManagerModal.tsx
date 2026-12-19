import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { ImagePlus, Lock, LogOut, ShieldAlert, Trash2, Upload, X } from 'lucide-react';
import {
  FEATURED_LOCATIONS,
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
} from '../data/pzeData';
import {
  addClientLogoDoc,
  addPortfolioPhotoDoc,
  deleteClientLogoDoc,
  deleteFeaturedLocationPhotoDoc,
  deletePortfolioPhotoDoc,
  RemoteMediaStore,
  ROOT_ADMIN_EMAIL,
  setFeaturedLocationPhotoDoc,
} from '../firebase';
import { compressImageToBudget, isSafeImageUrl } from '../utils/mediaStorage';

type ManagerTab = 'portfolio' | 'locations' | 'clients';

interface AssetManagerModalProps {
  isOpen: boolean;
  initialTab?: ManagerTab;
  initialLocationId?: string;
  user: User | null;
  isAdmin: boolean;
  authReady: boolean;
  store: RemoteMediaStore;
  onStoreChanged: (updater: (prev: RemoteMediaStore) => RemoteMediaStore) => void;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onClose: () => void;
}

const PORTFOLIO_UPLOAD_CATEGORIES = PORTFOLIO_CATEGORIES.filter(
  (c): c is Exclude<PortfolioCategory, 'All'> => c !== 'All'
);

export const AssetManagerModal: React.FC<AssetManagerModalProps> = ({
  isOpen,
  initialTab = 'portfolio',
  initialLocationId,
  user,
  isAdmin,
  authReady,
  store,
  onStoreChanged,
  onSignIn,
  onSignOut,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<ManagerTab>(initialTab);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Portfolio form state
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoCategory, setPhotoCategory] =
    useState<Exclude<PortfolioCategory, 'All'>>('Railway LED Flanges');
  const [photoLocation, setPhotoLocation] = useState('');
  const [photoDescription, setPhotoDescription] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoUrlInput, setPhotoUrlInput] = useState('');

  // Location photo state
  const [selectedLocId, setSelectedLocId] = useState(
    initialLocationId ?? FEATURED_LOCATIONS[0].id
  );
  const [locationUrlInput, setLocationUrlInput] = useState('');

  // Client logo state
  const [clientName, setClientName] = useState('');
  const [clientSector, setClientSector] = useState('');
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoUrlInput, setLogoUrlInput] = useState('');

  React.useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      if (initialLocationId) setSelectedLocId(initialLocationId);
      setErrorMsg(null);
      setSuccessMsg(null);
    }
  }, [isOpen, initialTab, initialLocationId]);

  if (!isOpen) return null;

  const flashSuccess = (message: string) => {
    setSuccessMsg(message);
    setErrorMsg(null);
  };

  const formatErrorMessage = (err: unknown): string => {
    if (err instanceof Error) {
      if (err.message.includes('Missing or insufficient permissions')) {
        return 'Permission denied. Only an authorized Admin account can make changes.';
      }
      if (err.message.includes('Quota exceeded')) {
        return 'Daily database quota reached. Please try again tomorrow.';
      }
      return err.message;
    }
    return 'Operation failed. Please try again.';
  };

  const handleAdminSignIn = async () => {
    setIsProcessing(true);
    setErrorMsg(null);
    try {
      await onSignIn();
    } catch (err) {
      setErrorMsg(formatErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAddPortfolioPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle.trim() || !photoLocation.trim()) {
      setErrorMsg('Please provide a title and city/station location.');
      return;
    }
    if (!photoFile && !photoUrlInput.trim()) {
      setErrorMsg('Please select an image file or paste an HTTPS image URL.');
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      let imageUrl = photoUrlInput.trim();
      if (photoFile) {
        imageUrl = await compressImageToBudget(photoFile, {
          maxWidth: 1000,
          maxChars: 245000,
          mimeType: 'image/jpeg',
          quality: 0.72,
        });
      } else if (!isSafeImageUrl(imageUrl)) {
        throw new Error('Please paste a valid HTTPS image URL.');
      }

      const created = await addPortfolioPhotoDoc({
        title: photoTitle,
        category: photoCategory,
        location: photoLocation,
        description:
          photoDescription.trim() ||
          `Actual PZE ${photoCategory.toLowerCase()} installation at ${photoLocation.trim()}.`,
        imageUrl,
      });

      onStoreChanged((prev) => ({
        ...prev,
        portfolioPhotos: [created, ...prev.portfolioPhotos],
      }));
      setPhotoTitle('');
      setPhotoLocation('');
      setPhotoDescription('');
      setPhotoFile(null);
      setPhotoUrlInput('');
      flashSuccess('Portfolio photograph published for all visitors.');
    } catch (err) {
      setErrorMsg(formatErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeletePortfolioPhoto = async (id: string) => {
    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await deletePortfolioPhotoDoc(id);
      onStoreChanged((prev) => ({
        ...prev,
        portfolioPhotos: prev.portfolioPhotos.filter((p) => p.id !== id),
      }));
      flashSuccess('Portfolio photograph removed.');
    } catch (err) {
      setErrorMsg(formatErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveLocationPhoto = async (file: File | null, urlText: string) => {
    if (!file && !urlText.trim()) {
      setErrorMsg('Please select an image file or paste an HTTPS image URL.');
      return;
    }
    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      let imageUrl = urlText.trim();
      if (file) {
        imageUrl = await compressImageToBudget(file, {
          maxWidth: 1000,
          maxChars: 245000,
          mimeType: 'image/jpeg',
          quality: 0.72,
        });
      } else if (!isSafeImageUrl(imageUrl)) {
        throw new Error('Please paste a valid HTTPS image URL.');
      }

      await setFeaturedLocationPhotoDoc(selectedLocId, imageUrl);
      onStoreChanged((prev) => ({
        ...prev,
        featuredLocationPhotos: {
          ...prev.featuredLocationPhotos,
          [selectedLocId]: imageUrl,
        },
      }));
      setLocationUrlInput('');
      flashSuccess('Featured location photograph updated for all visitors.');
    } catch (err) {
      setErrorMsg(formatErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRemoveLocationPhoto = async () => {
    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await deleteFeaturedLocationPhotoDoc(selectedLocId);
      onStoreChanged((prev) => {
        const next = { ...prev.featuredLocationPhotos };
        delete next[selectedLocId];
        return { ...prev, featuredLocationPhotos: next };
      });
      flashSuccess('Featured location override removed.');
    } catch (err) {
      setErrorMsg(formatErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleAddClientLogo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim()) {
      setErrorMsg('Please enter the client brand name.');
      return;
    }
    if (!logoFile && !logoUrlInput.trim()) {
      setErrorMsg('Please select a logo image or paste an HTTPS URL.');
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      let logoUrl = logoUrlInput.trim();
      if (logoFile) {
        logoUrl = await compressImageToBudget(logoFile, {
          maxWidth: 360,
          maxChars: 95000,
          mimeType: 'image/png',
          quality: 0.8,
        });
      } else if (!isSafeImageUrl(logoUrl)) {
        throw new Error('Please paste a valid HTTPS logo URL.');
      }

      const created = await addClientLogoDoc({
        name: clientName,
        sector: clientSector || undefined,
        logoUrl,
      });
      onStoreChanged((prev) => ({
        ...prev,
        clientLogos: [created, ...prev.clientLogos],
      }));
      setClientName('');
      setClientSector('');
      setLogoFile(null);
      setLogoUrlInput('');
      flashSuccess('Client logo published for all visitors.');
    } catch (err) {
      setErrorMsg(formatErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDeleteClientLogo = async (id: string) => {
    setIsProcessing(true);
    setErrorMsg(null);
    setSuccessMsg(null);
    try {
      await deleteClientLogoDoc(id);
      onStoreChanged((prev) => ({
        ...prev,
        clientLogos: prev.clientLogos.filter((l) => l.id !== id),
      }));
      flashSuccess('Client logo removed.');
    } catch (err) {
      setErrorMsg(formatErrorMessage(err));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1D3A]/70 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Media Manager"
    >
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold text-[#0B1D3A]">
              {isAdmin ? 'Admin Media Manager' : 'Admin Access'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 truncate">
              {isAdmin
                ? `Signed in as ${user?.email} · Changes publish live for all visitors.`
                : 'Restricted to authorized Pride Zenith Enterprises administrator only.'}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {user && (
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close media manager"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Auth Gate: Signed Out */}
        {!authReady ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Checking admin session…
          </div>
        ) : !user ? (
          <div className="p-8 sm:p-10 text-center space-y-5">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1D3A] text-orange-400">
              <Lock className="h-6 w-6" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h4 className="font-display text-xl font-bold text-[#0B1D3A]">
                Administrator Sign-In Required
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Public visitors cannot upload, edit, or delete website media. Sign in with the
                authorized Google account (<span className="font-semibold text-[#0B1D3A]">{ROOT_ADMIN_EMAIL}</span>)
                to manage live site photos and client logos.
              </p>
            </div>
            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 font-medium max-w-md mx-auto">
                {errorMsg}
              </div>
            )}
            <button
              type="button"
              disabled={isProcessing}
              onClick={() => void handleAdminSignIn()}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0B1D3A] hover:bg-[#17376B] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              <Lock className="h-4 w-4 text-orange-400" />
              {isProcessing ? 'Signing in…' : 'Sign in with Google'}
            </button>
          </div>
        ) : !isAdmin ? (
          /* Auth Gate: Non-Admin Signed-In Account */
          <div className="p-8 sm:p-10 text-center space-y-5">
            <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 border border-red-200">
              <ShieldAlert className="h-7 w-7" />
            </div>
            <div className="space-y-2 max-w-md mx-auto">
              <h4 className="font-display text-xl font-bold text-[#0B1D3A]">
                Access Restricted
              </h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                You are signed in as{' '}
                <span className="font-semibold text-[#0B1D3A]">{user.email}</span>, which does
                not have admin permissions. Only the authorized PZE administrator can upload or
                manage photos.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => void onSignOut()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1D3A] text-sm font-semibold cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Switch Google Account
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-lg bg-[#0B1D3A] hover:bg-[#17376B] text-white text-sm font-semibold cursor-pointer"
              >
                Back to Website
              </button>
            </div>
          </div>
        ) : (
          /* Authorized Admin UI */
          <>
            {/* Tabs */}
            <div className="px-6 pt-3 border-b border-slate-200 flex gap-2 bg-slate-50 overflow-x-auto">
              {(
                [
                  { id: 'portfolio', label: 'Portfolio Site Photos' },
                  { id: 'locations', label: 'Featured Locations' },
                  { id: 'clients', label: 'Client Brand Logos' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setErrorMsg(null);
                    setSuccessMsg(null);
                  }}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-t-lg border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-[#EA580C] text-[#0B1D3A] bg-white'
                      : 'border-transparent text-slate-500 hover:text-[#0B1D3A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {errorMsg && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
                  {errorMsg}
                </div>
              )}
              {successMsg && (
                <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium">
                  {successMsg}
                </div>
              )}

              {activeTab === 'portfolio' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddPortfolioPhoto} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Installation Title *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={120}
                          value={photoTitle}
                          onChange={(e) => setPhotoTitle(e.target.value)}
                          placeholder="e.g., Solapur Platform 1 LED Flange"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Category *
                        </label>
                        <select
                          value={photoCategory}
                          onChange={(e) =>
                            setPhotoCategory(
                              e.target.value as Exclude<PortfolioCategory, 'All'>
                            )
                          }
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        >
                          {PORTFOLIO_UPLOAD_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          City / Station Name *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={120}
                          value={photoLocation}
                          onChange={(e) => setPhotoLocation(e.target.value)}
                          placeholder="e.g., Solapur, Maharashtra"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Upload Image File (Auto-Compressed)
                        </label>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          onChange={(e) => setPhotoFile(e.target.files?.[0] ?? null)}
                          className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-[#0B1D3A] hover:file:bg-slate-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Or Paste HTTPS Image URL (Optional)
                      </label>
                      <input
                        type="url"
                        value={photoUrlInput}
                        onChange={(e) => setPhotoUrlInput(e.target.value)}
                        placeholder="https://example.com/site-photo.jpg"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Brief Description
                      </label>
                      <input
                        type="text"
                        maxLength={400}
                        value={photoDescription}
                        onChange={(e) => setPhotoDescription(e.target.value)}
                        placeholder="Optional media specification or site placement note"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Upload className="h-4 w-4" />
                      {isProcessing ? 'Publishing…' : 'Publish to Portfolio'}
                    </button>
                  </form>

                  {store.portfolioPhotos.length > 0 && (
                    <div className="pt-4 border-t border-slate-200">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                        Published Admin Photos ({store.portfolioPhotos.length})
                      </h4>
                      <div className="space-y-2.5">
                        {store.portfolioPhotos.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-lg border border-slate-200 bg-slate-50"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={item.imageUrl}
                                alt={item.title}
                                className="h-12 w-20 object-cover rounded border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#0B1D3A] truncate">
                                  {item.title}
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                  {item.category} · {item.location}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              disabled={isProcessing}
                              onClick={() => void handleDeletePortfolioPhoto(item.id)}
                              aria-label={`Remove ${item.title}`}
                              className="p-2 text-slate-400 hover:text-red-600 cursor-pointer disabled:opacity-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'locations' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Select Featured Location
                    </label>
                    <select
                      value={selectedLocId}
                      onChange={(e) => setSelectedLocId(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                    >
                      {FEATURED_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.locationName} — {loc.format}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-[#0B1D3A]">
                        Upload Verified Site Photograph
                      </p>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        disabled={isProcessing}
                        onChange={(e) => {
                          const f = e.target.files?.[0] ?? null;
                          if (f) void handleSaveLocationPhoto(f, '');
                        }}
                        className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#0B1D3A] file:text-white hover:file:bg-[#17376B]"
                      />
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="url"
                        value={locationUrlInput}
                        onChange={(e) => setLocationUrlInput(e.target.value)}
                        placeholder="Or paste https:// image URL"
                        className="flex-1 px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                      <button
                        type="button"
                        disabled={isProcessing || !locationUrlInput.trim()}
                        onClick={() => void handleSaveLocationPhoto(null, locationUrlInput)}
                        className="px-4 py-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Save URL
                      </button>
                    </div>

                    {store.featuredLocationPhotos[selectedLocId] && (
                      <div className="pt-2 flex items-center justify-between gap-4 border-t border-slate-200">
                        <img
                          src={store.featuredLocationPhotos[selectedLocId]}
                          alt="Location preview"
                          className="h-20 w-36 object-cover rounded-lg border border-slate-200"
                        />
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => void handleRemoveLocationPhoto()}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline cursor-pointer disabled:opacity-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove Override
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'clients' && (
                <div className="space-y-6">
                  <form onSubmit={handleAddClientLogo} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Client / Brand Name *
                        </label>
                        <input
                          type="text"
                          required
                          maxLength={80}
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="e.g., Client Brand Name"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Industry / Campaign (Optional)
                        </label>
                        <input
                          type="text"
                          maxLength={80}
                          value={clientSector}
                          onChange={(e) => setClientSector(e.target.value)}
                          placeholder="e.g., Banking / Retail / FMCG"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Brand Logo File (PNG, JPG, WebP, GIF, or SVG)
                      </label>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml"
                        onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)}
                        className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-slate-100 file:text-[#0B1D3A] hover:file:bg-slate-200"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Or Paste HTTPS Logo URL (Optional)
                      </label>
                      <input
                        type="url"
                        value={logoUrlInput}
                        onChange={(e) => setLogoUrlInput(e.target.value)}
                        placeholder="https://example.com/logo.png"
                        className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isProcessing}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <ImagePlus className="h-4 w-4" />
                      {isProcessing ? 'Publishing…' : 'Publish Client Logo'}
                    </button>
                  </form>

                  {store.clientLogos.length > 0 && (
                    <div className="pt-4 border-t border-slate-200">
                      <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                        Published Client Logos ({store.clientLogos.length})
                      </h4>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {store.clientLogos.map((logo) => (
                          <div
                            key={logo.id}
                            className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <img
                                src={logo.logoUrl}
                                alt={logo.name}
                                className="h-8 max-w-full object-contain mb-1"
                              />
                              <p className="text-xs font-semibold text-[#0B1D3A] truncate">
                                {logo.name}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={isProcessing}
                              onClick={() => void handleDeleteClientLogo(logo.id)}
                              aria-label={`Remove ${logo.name}`}
                              className="p-1.5 text-slate-400 hover:text-red-600 cursor-pointer shrink-0 disabled:opacity-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
