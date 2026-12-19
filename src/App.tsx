import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  Compass,
  Expand,
  Globe,
  Layers,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
  Send,
  Sliders,
  TrainFront,
  Upload,
  Wrench,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import { AssetManagerModal } from './components/AssetManagerModal';
import { Header } from './components/Header';
import { IndiaNetworkMap } from './components/IndiaNetworkMap';
import { ArchitecturalMediaPlate, MediaImage } from './components/MediaPlates';
import { PortfolioLightbox } from './components/PortfolioLightbox';
import { VrindavanGoogleMap } from './components/VrindavanGoogleMap';
import {
  ACTUAL_SITE_PORTFOLIO_ITEMS,
  ADVERTISING_SERVICES,
  AdvertisingService,
  AdvantageItem,
  buildLocationWhatsAppUrl,
  buildServiceWhatsAppUrl,
  buildWhatsAppUrl,
  FEATURED_LOCATIONS,
  GENERATED_MEDIA_ASSETS,
  NETWORK_CITIES,
  NetworkCity,
  PORTFOLIO_CATEGORIES,
  PortfolioCategory,
  PortfolioItem,
  PZE_CONTACT,
  PZE_OFFICE_CONTACTS,
  SITE_PHOTO_ASSETS,
  WHY_CHOOSE_PZE,
} from './data/pzeData';
import {
  auth,
  checkIsAdminUser,
  EMPTY_REMOTE_MEDIA_STORE,
  fetchPublicMediaStore,
  googleProvider,
  RemoteMediaStore,
} from './firebase';

const ADVANTAGE_ICONS: Record<
  AdvantageItem['iconKey'],
  React.ComponentType<{ className?: string }>
> = {
  globe: Globe,
  award: Award,
  compass: Compass,
  train: TrainFront,
  wrench: Wrench,
  layers: Layers,
  sliders: Sliders,
};

interface ContactFormState {
  name: string;
  companyName: string;
  phone: string;
  email: string;
  location: string;
  mediaType: string;
  requirements: string;
  message: string;
}

const INITIAL_FORM_STATE: ContactFormState = {
  name: '',
  companyName: '',
  phone: '',
  email: '',
  location: 'PAN India / Multiple Locations',
  mediaType: 'Railway Station Advertising',
  requirements: '',
  message: '',
};

export default function App() {
  const [remoteStore, setRemoteStore] = useState<RemoteMediaStore>(EMPTY_REMOTE_MEDIA_STORE);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activePortfolioFilter, setActivePortfolioFilter] =
    useState<PortfolioCategory>('All');
  const [lightboxState, setLightboxState] = useState<{
    items: PortfolioItem[];
    index: number;
  } | null>(null);
  const [selectedService, setSelectedService] = useState<AdvertisingService | null>(null);
  const [assetModalState, setAssetModalState] = useState<{
    isOpen: boolean;
    tab: 'portfolio' | 'locations' | 'clients';
    locationId?: string;
  }>({ isOpen: false, tab: 'portfolio' });

  const [quotaExceeded, setQuotaExceeded] = useState(false);

  // Contact form state
  const [formState, setFormState] = useState<ContactFormState>(INITIAL_FORM_STATE);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const handleQuota = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(false);
      void checkIsAdminUser(user)
        .then((admin) => setIsAdmin(admin))
        .catch(() => setIsAdmin(false))
        .finally(() => setAuthReady(true));
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let active = true;
    fetchPublicMediaStore()
      .then((store) => {
        if (active) setRemoteStore(store);
      })
      .catch((err) => {
        console.error('Failed to load published media:', err);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAdminSignIn = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const handleAdminSignOut = async () => {
    await signOut(auth);
    setIsAdmin(false);
  };

  // Prioritize admin-published Firestore uploads first, followed by curated verified PZE site captures
  const combinedPortfolio = useMemo<PortfolioItem[]>(() => {
    const uploadedItems: PortfolioItem[] = remoteStore.portfolioPhotos.map((photo, idx) => ({
      id: photo.id,
      title: photo.title,
      category: photo.category,
      location: `${photo.location} · Verified PZE Site`,
      description: photo.description,
      imageUrl: photo.imageUrl,
      isActualSitePhoto: true,
      featuredSpan: idx === 0 ? 'wide' : 'standard',
    }));

    return [...uploadedItems, ...ACTUAL_SITE_PORTFOLIO_ITEMS];
  }, [remoteStore.portfolioPhotos]);

  const filteredPortfolio = useMemo(() => {
    if (activePortfolioFilter === 'All') return combinedPortfolio;
    return combinedPortfolio.filter((item) => item.category === activePortfolioFilter);
  }, [combinedPortfolio, activePortfolioFilter]);

  const handleInspectCityPhoto = (city: NetworkCity, photoIndex: number) => {
    if (!city.sitePhotos || city.sitePhotos.length === 0) return;
    const cityItems: PortfolioItem[] = city.sitePhotos.map((photo, idx) => ({
      id: `${city.id}-photo-${idx}`,
      title: photo.title,
      category: 'Station Branding',
      location: `${city.name}, ${city.stateName}`,
      description: `${city.highlight} (${photo.format})`,
      imageUrl: photo.imageUrl,
      imagePosition: photo.imagePosition,
      isActualSitePhoto: true,
    }));
    setLightboxState({ items: cityItems, index: photoIndex });
  };

  const scrollToContactWithPreset = (preset: Partial<ContactFormState>) => {
    setFormState((prev) => ({ ...prev, ...preset }));
    setFormSubmitted(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = formState.phone.replace(/[^\d+]/g, '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email.trim());

    if (!formState.name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (!emailValid) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setFormSubmitted(true);
  };

  const buildFormWhatsAppUrl = () => {
    const summary = [
      'Hello Pride Zenith Enterprises,',
      '',
      `Name: ${formState.name || 'Not specified'}`,
      formState.companyName ? `Company: ${formState.companyName}` : null,
      formState.phone ? `Phone: ${formState.phone}` : null,
      formState.email ? `Email: ${formState.email}` : null,
      `Interested Location: ${formState.location}`,
      `Advertising Media Type: ${formState.mediaType}`,
      formState.requirements ? `Campaign Requirements: ${formState.requirements}` : null,
      formState.message ? `Message: ${formState.message}` : null,
      '',
      'Please share available advertising options and rates.',
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    return buildWhatsAppUrl(summary);
  };

  return (
    <div id="home" className="min-h-screen bg-white text-[#0B1D3A] flex flex-col">
      {/* Google Maps Platform Case A Quota Notice (only shown if demo key quota exceeded) */}
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        onDiscussCampaign={() =>
          scrollToContactWithPreset({
            location: 'PAN India / Multiple Locations',
          })
        }
      />

      <main className="flex-1">
        {/* SECTION 1: HERO BANNER */}
        <section className="relative bg-[#0B1D3A] text-white overflow-hidden">
          <div className="absolute inset-0">
            <MediaImage
              src={GENERATED_MEDIA_ASSETS.heroStation}
              alt="Modern Indian railway station concourse with illuminated LED advertising pillars"
              fallbackTitle="Pride Zenith Enterprises — Outdoor & Transit Media"
              plateVariant="railway"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#071428]/95 via-[#0B1D3A]/80 to-[#0B1D3A]/45"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28">
            <div className="max-w-3xl">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-orange-400 mb-4">
                {PZE_CONTACT.positioning} · ESTABLISHED {PZE_CONTACT.established}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-white leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.3vw, 3.9rem)',
                  textWrap: 'balance',
                }}
              >
                WE MAKE BRANDS VISIBLE ACROSS INDIA.
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-200 leading-relaxed max-w-2xl">
                Powerful Outdoor Advertising. Strategic Transit Media. Nationwide Brand Visibility.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#locations"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Our Media Network
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm sm:text-base font-semibold backdrop-blur-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Discuss Your Campaign
                </a>
              </div>
            </div>
          </div>

          {/* Full-width Factual Corporate Anchor Bar */}
          <div className="relative z-10 border-t border-white/15 bg-[#071428]/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 text-xs sm:text-sm">
              <div>
                <p className="text-slate-400">Operating Since</p>
                <p className="font-display font-semibold text-white mt-0.5 tabular-nums">
                  Established {PZE_CONTACT.established}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Media Formats</p>
                <p className="font-display font-semibold text-white mt-0.5 tabular-nums">
                  12 Outdoor & Transit Solutions
                </p>
              </div>
              <div>
                <p className="text-slate-400">Active Footprint</p>
                <p className="font-display font-semibold text-white mt-0.5 tabular-nums">
                  13 Key Cities · 4 States
                </p>
              </div>
              <div>
                <p className="text-slate-400">Head Office</p>
                <p className="font-display font-semibold text-white mt-0.5">
                  Vrindavan, Mathura (UP)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: ABOUT PRIDE ZENITH ENTERPRISES */}
        <section id="about" className="py-20 sm:py-24 bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#1D4ED8] mb-3">
                  About Pride Zenith Enterprises
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A] leading-tight"
                  style={{ textWrap: 'balance' }}
                >
                  Creating Visibility. Building Brands. Delivering Impact.
                </h2>

                <div className="mt-6 space-y-4 text-slate-600 text-base leading-relaxed">
                  <p>
                    Pride Zenith Enterprises is an outdoor and transit media advertising agency
                    providing strategic advertising solutions across India.
                  </p>
                  <p>
                    Established in 2015, PZE specializes in railway station advertising, transit
                    media, outdoor hoardings, LED advertising structures and customized brand
                    visibility campaigns.
                  </p>
                  <p>
                    With experience in media planning, fabrication, installation and campaign
                    management, we help brands connect with audiences at high-footfall locations.
                  </p>
                  <p>
                    Our focus is to deliver impactful advertising opportunities through strategic
                    media placement and professional execution.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-6 text-sm text-slate-600">
                  <div>
                    <span className="font-semibold text-[#0B1D3A]">Head Office:</span>{' '}
                    Vrindavan, Mathura, UP
                  </div>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <div>
                    <span className="font-semibold text-[#0B1D3A]">Direct Desk:</span>{' '}
                    <a
                      href={`tel:+${PZE_CONTACT.whatsappNumber}`}
                      className="text-[#1D4ED8] font-semibold hover:underline tabular-nums"
                    >
                      {PZE_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col">
                <div className="relative flex-1 min-h-[300px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                  <MediaImage
                    src={SITE_PHOTO_ASSETS.mathuraPf1LightingGla}
                    alt="Actual PZE illuminated lighting boards installed along Platform 1 at Mathura Junction"
                    fallbackTitle="Mathura Junction Illuminated Platform Boards"
                    plateVariant="railway"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1D3A]/90 via-[#0B1D3A]/50 to-transparent p-6">
                    <p className="text-xs font-medium text-blue-200">
                      Actual PZE Installation · Mathura Junction, UP
                    </p>
                    <p className="font-display text-lg font-semibold text-white mt-0.5">
                      Illuminated Platform Boards, LED Flanges & Pan India Transit Media
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: OUR ADVERTISING SOLUTIONS */}
        <section id="services" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#EA580C] mb-2">
                  Our Advertising Solutions
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]"
                  style={{ textWrap: 'balance' }}
                >
                  Outdoor & Transit Media Services Across India
                </h2>
              </div>
              <p className="text-sm sm:text-base text-slate-600 max-w-md">
                Twelve specialized media formats planned, fabricated, and installed for sustained
                visibility at high-footfall destinations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {ADVERTISING_SERVICES.map((service) => {
                const imageSrc = service.defaultImage;

                return (
                  <article
                    key={service.id}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col hover:border-[#1D4ED8]/50 transition-colors duration-200"
                  >
                    {/* Large 16:9 Visual Frame */}
                    <div className="aspect-video w-full overflow-hidden bg-slate-900 relative">
                      {imageSrc ? (
                        <MediaImage
                          src={imageSrc}
                          alt={service.title}
                          fallbackTitle={service.title}
                          plateVariant={service.plateVariant}
                          className={`w-full h-full object-cover ${
                            service.imageClassName ?? 'object-center'
                          } transition-transform duration-300 group-hover:scale-[1.03]`}
                        />
                      ) : (
                        <ArchitecturalMediaPlate
                          variant={service.plateVariant}
                          title={service.title}
                          subtitle={service.category}
                          className="w-full h-full"
                        />
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          <span className="tabular-nums font-semibold text-[#1D4ED8]">
                            {service.index}
                          </span>{' '}
                          <span aria-hidden="true">·</span> {service.category}
                        </p>
                        <h3 className="font-display text-xl font-bold text-[#0B1D3A] mt-1.5">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                          {service.shortDescription}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedService(service)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1D3A] hover:text-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Explore More
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <a
                          href={buildServiceWhatsAppUrl(service.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-[#16A34A] text-[#15803D] hover:text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 4: OUR ADVERTISING PORTFOLIO */}
        <section id="portfolio" className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#1D4ED8] mb-2">
                  Our Advertising Portfolio
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]"
                  style={{ textWrap: 'balance' }}
                >
                  Large-Format Installations & Media Showcase
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3">
                  Click any photograph to open the full-screen lightbox. Actual company site
                  photographs uploaded by PZE automatically appear first.
                </p>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() =>
                    setAssetModalState({ isOpen: true, tab: 'portfolio' })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#0B1D3A] text-[#0B1D3A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto cursor-pointer"
                >
                  <Camera className="h-4 w-4 text-[#EA580C]" />
                  Upload Site Photos
                </button>
              )}
            </div>

            {/* Category Filter Controls */}
            <div
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-100 rounded-xl mb-10"
              role="tablist"
              aria-label="Filter advertising portfolio by media category"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activePortfolioFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePortfolioFilter(category)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#0B1D3A] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0B1D3A] hover:bg-white/70'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Large Editorial Photographic Gallery */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {filteredPortfolio.map((item, idx) => {
                const isWide = item.featuredSpan === 'wide' && idx % 3 === 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setLightboxState({ items: filteredPortfolio, index: idx })
                    }
                    className={`group relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                      isWide ? 'md:col-span-2 aspect-[16/8]' : 'aspect-[16/10]'
                    }`}
                  >
                    <MediaImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      plateVariant="railway"
                      className={`w-full h-full object-cover ${
                        item.imagePosition ?? 'object-center'
                      } transition-transform duration-300 group-hover:scale-[1.02]`}
                    />

                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#071428]/90 via-[#071428]/30 to-transparent"
                      aria-hidden="true"
                    />

                    <div className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/50 text-white border border-white/15 opacity-90 group-hover:bg-[#EA580C] group-hover:border-[#EA580C] transition-colors">
                      <Expand className="h-4 w-4" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                      <p className="text-xs font-medium text-orange-300">
                        {item.category} <span aria-hidden="true">·</span> {item.location}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 mt-1.5 line-clamp-2 max-w-2xl">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5: OUR PAN INDIA PRESENCE */}
        <section id="locations" className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#EA580C] mb-2">
                Our PAN India Presence
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]"
                style={{ textWrap: 'balance' }}
              >
                OUR MEDIA NETWORK ACROSS INDIA
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                Select any state or city marker below to explore active railway, LED, unipole, and
                outdoor hoarding opportunities across our nationwide portfolio.
              </p>
            </div>

            <IndiaNetworkMap
              onSelectLocationForQuote={(cityName) =>
                scrollToContactWithPreset({ location: cityName })
              }
              onInspectCityPhoto={handleInspectCityPhoto}
            />
          </div>
        </section>

        {/* SECTION 6: FEATURED ADVERTISING LOCATIONS */}
        <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#1D4ED8] mb-2">
                  Featured Advertising Locations
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]"
                  style={{ textWrap: 'balance' }}
                >
                  Key Junctions & High-Footfall Corridors
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                Verified site photographs appear immediately once uploaded. Only authentic
                company photographs are displayed as verified site captures.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {FEATURED_LOCATIONS.map((loc) => {
                const uploadedPhoto = remoteStore.featuredLocationPhotos[loc.id];
                const displayPhoto = uploadedPhoto ?? loc.defaultImage;

                return (
                  <article
                    key={loc.id}
                    className="bg-white rounded-2xl border border-slate-200 overflow-hidden flex flex-col"
                  >
                    <div className="relative w-full overflow-hidden bg-[#0B1D3A] aspect-video">
                      {displayPhoto ? (
                        <>
                          <MediaImage
                            src={displayPhoto}
                            alt={`${loc.locationName} — ${loc.format}`}
                            fallbackTitle={loc.locationName}
                            plateVariant={loc.plateVariant}
                            className={`w-full h-full object-cover ${
                              uploadedPhoto
                                ? 'object-center'
                                : loc.imagePosition ?? 'object-center'
                            }`}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const matchedCity = NETWORK_CITIES.find(
                                (c) => c.featuredLocationId === loc.id
                              );
                              if (
                                !uploadedPhoto &&
                                matchedCity?.sitePhotos &&
                                matchedCity.sitePhotos.length > 0
                              ) {
                                handleInspectCityPhoto(matchedCity, 0);
                              } else {
                                setLightboxState({
                                  items: [
                                    {
                                      id: `loc-${loc.id}`,
                                      title: loc.locationName,
                                      category: 'Station Branding',
                                      location: `${loc.city}, ${loc.state}`,
                                      description: loc.description,
                                      imageUrl: displayPhoto,
                                      imagePosition: loc.imagePosition,
                                      isActualSitePhoto: true,
                                    },
                                  ],
                                  index: 0,
                                });
                              }
                            }}
                            aria-label={`View full-screen photos for ${loc.locationName}`}
                            className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/65 hover:bg-[#1D4ED8] text-white text-xs font-medium border border-white/15 backdrop-blur-sm transition-colors cursor-pointer"
                          >
                            <Expand className="h-3.5 w-3.5" />
                            View Full Photo
                          </button>
                        </>
                      ) : (
                        <ArchitecturalMediaPlate
                          variant={loc.plateVariant}
                          title={`${loc.locationName} — ${loc.format}`}
                          subtitle={`${loc.city}, ${loc.state} · Site Photo Slot`}
                          className="w-full h-full"
                        />
                      )}

                      {isAdmin && (
                        <button
                          type="button"
                          onClick={() =>
                            setAssetModalState({
                              isOpen: true,
                              tab: 'locations',
                              locationId: loc.id,
                            })
                          }
                          className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 hover:bg-[#EA580C] text-white text-xs font-medium border border-white/15 backdrop-blur-sm transition-colors cursor-pointer"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          {displayPhoto ? 'Update Photo' : 'Upload Site Photo'}
                        </button>
                      )}
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-medium text-[#1D4ED8]">
                          {loc.state} <span aria-hidden="true">·</span> {loc.format}
                        </p>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0B1D3A] mt-1">
                          {loc.locationName}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mt-2.5">
                          {loc.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                        <a
                          href={buildLocationWhatsAppUrl(loc.locationName, loc.format)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Inquire on WhatsApp
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            scrollToContactWithPreset({
                              location: loc.city,
                              mediaType: loc.format,
                            })
                          }
                          className="text-xs sm:text-sm font-semibold text-[#0B1D3A] hover:text-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Request Rate Card →
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 7: WHY CHOOSE PZE? */}
        <section className="py-20 sm:py-24 bg-slate-50 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#EA580C] mb-2">
                Why Choose PZE?
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]"
                style={{ textWrap: 'balance' }}
              >
                Execution Discipline Built for National Scale
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {WHY_CHOOSE_PZE.map((item, idx) => {
                const Icon = ADVANTAGE_ICONS[item.iconKey];
                const spanFullLast = idx === WHY_CHOOSE_PZE.length - 1;

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 flex flex-col justify-between ${
                      spanFullLast ? 'md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1D3A] text-orange-400 shrink-0">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#1D4ED8] tabular-nums">
                          {item.index}
                        </p>
                        <h3 className="font-display text-lg font-bold text-[#0B1D3A] mt-0.5">
                          {item.title}
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed mt-2">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 8: OUR CLIENTS & BRAND COLLABORATIONS */}
        <section className="py-20 sm:py-24 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#1D4ED8] mb-2">
                  Our Clients & Brand Collaborations
                </p>
                <h2
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]"
                  style={{ textWrap: 'balance' }}
                >
                  Trusted Brand Collaborations Across India
                </h2>
              </div>

              {isAdmin && (
                <button
                  type="button"
                  onClick={() => setAssetModalState({ isOpen: true, tab: 'clients' })}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#0B1D3A] text-[#0B1D3A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-[#EA580C]" />
                  Manage Client Logos
                </button>
              )}
            </div>

            {remoteStore.clientLogos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
                {remoteStore.clientLogos.map((client) => (
                  <div
                    key={client.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col items-center justify-center text-center min-h-[140px]"
                  >
                    <img
                      src={client.logoUrl}
                      alt={client.name}
                      className="max-h-14 max-w-full object-contain mb-3"
                    />
                    <p className="font-display text-sm font-semibold text-[#0B1D3A]">
                      {client.name}
                    </p>
                    {client.sector && (
                      <p className="text-xs text-slate-500 mt-0.5">{client.sector}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="max-w-2xl">
                  <h3 className="font-display text-xl font-bold text-[#0B1D3A]">
                    Verified Client Logo Showcase
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
                    Pride Zenith Enterprises collaborates with regional and national brands across
                    retail, banking, telecom, real estate, and FMCG. Verified partner brand logos
                    are published here by our admin team.
                  </p>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setAssetModalState({ isOpen: true, tab: 'clients' })}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0B1D3A] hover:bg-[#17376B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Upload className="h-4 w-4 text-orange-400" />
                    Upload Client Logos
                  </button>
                )}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 9: LET'S DISCUSS YOUR ADVERTISING CAMPAIGN */}
        <section className="py-20 sm:py-24 bg-[#0B1D3A] text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-orange-400 mb-3">
                Nationwide Campaign Desk
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                READY TO MAKE YOUR BRAND VISIBLE?
              </h2>
              <p className="text-base sm:text-lg text-slate-300 mt-4 leading-relaxed">
                Looking for impactful advertising locations across India? Connect with Pride Zenith
                Enterprises and let us help you plan your next campaign.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm sm:text-base font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Now
              </a>
            </div>
          </div>
        </section>

        {/* CONTACT PAGE / SECTION + VRINDAVAN GOOGLE MAP */}
        <section id="contact" className="py-20 sm:py-24 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#1D4ED8] mb-2">
                Contact Pride Zenith Enterprises
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1D3A]"
                style={{ textWrap: 'balance' }}
              >
                Plan Your Next Outdoor or Transit Campaign
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-3">
                Submit your campaign brief below or connect directly with our team on WhatsApp for
                available inventory, media specs, and rates.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Inquiry Form */}
              <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
                {formSubmitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-[#16A34A]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#0B1D3A]">
                      Inquiry Ready for Our Campaign Desk
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-[#0B1D3A]">{formState.name}</span>.
                      Send your pre-filled brief directly on WhatsApp or via email to{' '}
                      <span className="font-semibold text-[#1D4ED8]">{PZE_CONTACT.email}</span> for
                      immediate rate card sharing.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={buildFormWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Send Brief on WhatsApp
                      </a>

                      <a
                        href={`mailto:${PZE_CONTACT.email}?subject=${encodeURIComponent(
                          `Advertising Inquiry — ${formState.location} (${formState.mediaType})`
                        )}&body=${encodeURIComponent(
                          `Name: ${formState.name}\nCompany: ${formState.companyName}\nPhone: ${formState.phone}\nEmail: ${formState.email}\nLocation: ${formState.location}\nMedia Type: ${formState.mediaType}\nRequirements: ${formState.requirements}\nMessage: ${formState.message}`
                        )}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white hover:border-[#0B1D3A] text-[#0B1D3A] text-sm font-semibold transition-colors"
                      >
                        <Mail className="h-4 w-4" />
                        Open Email Client
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormState(INITIAL_FORM_STATE);
                      }}
                      className="text-xs font-semibold text-slate-500 hover:text-[#0B1D3A] underline cursor-pointer pt-2"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                    {formError && (
                      <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800 font-medium">
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formState.name}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, name: e.target.value }))
                          }
                          placeholder="Your Full Name"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Company Name
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={formState.companyName}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, companyName: e.target.value }))
                          }
                          placeholder="Organization / Brand Name"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          value={formState.phone}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, phone: e.target.value }))
                          }
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] tabular-nums"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, email: e.target.value }))
                          }
                          placeholder="you@company.com"
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-location"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Interested Advertising Location
                        </label>
                        <select
                          id="contact-location"
                          value={formState.location}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, location: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        >
                          <option value="PAN India / Multiple Locations">
                            PAN India / Multiple Locations
                          </option>
                          {NETWORK_CITIES.map((city) => (
                            <option key={city.id} value={city.name}>
                              {city.name} ({city.stateName})
                            </option>
                          ))}
                          <option value="Other Location">Other Location in India</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-media"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          Advertising Media Type
                        </label>
                        <select
                          id="contact-media"
                          value={formState.mediaType}
                          onChange={(e) =>
                            setFormState((s) => ({ ...s, mediaType: e.target.value }))
                          }
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                        >
                          {ADVERTISING_SERVICES.map((srv) => (
                            <option key={srv.id} value={srv.title}>
                              {srv.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-requirements"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Campaign Requirements
                      </label>
                      <input
                        id="contact-requirements"
                        type="text"
                        value={formState.requirements}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, requirements: e.target.value }))
                        }
                        placeholder="e.g., 3-month campaign duration, 10 LED flanges, target start date"
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, message: e.target.value }))
                        }
                        placeholder="Share your campaign objectives, target audience, or specific station/corridor preferences..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]"
                      />
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Send className="h-4 w-4" />
                        Submit Inquiry
                      </button>

                      <a
                        href={buildFormWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Direct WhatsApp Inquiry
                      </a>
                    </div>
                  </form>
                )}
              </div>

              {/* Right Column: Office Details + Vrindavan Google Map */}
              <div className="lg:col-span-5 space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#EA580C]">
                      Head Office
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#0B1D3A] mt-1">
                      {PZE_CONTACT.companyName}
                    </h3>
                  </div>

                  <div className="space-y-4 text-sm text-slate-600">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-[#1D4ED8] shrink-0 mt-0.5" />
                      <p className="leading-relaxed">{PZE_CONTACT.address}</p>
                    </div>

                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-[#1D4ED8] shrink-0" />
                      <a
                        href={`mailto:${PZE_CONTACT.email}`}
                        className="font-semibold text-[#0B1D3A] hover:text-[#1D4ED8]"
                      >
                        {PZE_CONTACT.email}
                      </a>
                    </div>

                    <div className="pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-2 mb-3">
                        <Phone className="h-4 w-4 text-[#EA580C] shrink-0" />
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Department & Branch Contacts
                        </p>
                      </div>
                      <dl className="divide-y divide-slate-100">
                        {PZE_OFFICE_CONTACTS.map((contact) => (
                          <div
                            key={contact.id}
                            className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
                          >
                            <dt className="text-sm text-slate-600 font-medium">
                              {contact.label}
                            </dt>
                            <dd className="shrink-0">
                              <a
                                href={`tel:${contact.tel}`}
                                className="text-sm font-semibold text-[#0B1D3A] hover:text-[#1D4ED8] tabular-nums whitespace-nowrap"
                              >
                                {contact.phoneDisplay}
                              </a>
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat on WhatsApp ({PZE_CONTACT.phoneDisplay})
                    </a>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 p-4">
                  <div className="px-2 pb-3 flex items-center justify-between">
                    <h4 className="font-display text-sm font-bold text-[#0B1D3A]">
                      Vrindavan Head Office Map
                    </h4>
                    <span className="text-xs text-slate-500">Mathura, UP – 281121</span>
                  </div>
                  <VrindavanGoogleMap />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* SECTION 10: FOOTER */}
      <footer className="bg-[#071428] text-slate-300 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5 space-y-3">
              <p className="font-display text-xl font-bold text-white">
                {PZE_CONTACT.companyName}
              </p>
              <p className="text-xs font-semibold tracking-wider text-orange-400">
                {PZE_CONTACT.positioning}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed max-w-md">
                {PZE_CONTACT.tagline}
              </p>
              <div className="pt-3 space-y-1.5 text-sm text-slate-400">
                <p>
                  <span className="text-slate-200 font-medium">Office:</span>{' '}
                  {PZE_CONTACT.address}
                </p>
                <p>
                  <span className="text-slate-200 font-medium">Email:</span>{' '}
                  <a
                    href={`mailto:${PZE_CONTACT.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {PZE_CONTACT.email}
                  </a>
                </p>
                <p>
                  <span className="text-slate-200 font-medium">Phone / WhatsApp:</span>{' '}
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors tabular-nums"
                  >
                    {PZE_CONTACT.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>

            <div className="md:col-span-3">
              <h4 className="font-display text-sm font-semibold text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#home" className="hover:text-white transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-white transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#locations" className="hover:text-white transition-colors">
                    Locations
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-white transition-colors">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-5">
              <div>
                <h4 className="font-display text-sm font-semibold text-white mb-4">
                  Social Media
                </h4>
                <div className="flex flex-wrap gap-3 text-sm">
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg border border-white/15 hover:border-orange-400 hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg border border-white/15 hover:border-orange-400 hover:text-white transition-colors"
                  >
                    Facebook
                  </a>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 rounded-lg border border-white/15 hover:border-orange-400 hover:text-white transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {!currentUser ? (
                  <button
                    type="button"
                    onClick={() =>
                      setAssetModalState({ isOpen: true, tab: 'portfolio' })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    Admin Login
                  </button>
                ) : isAdmin ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setAssetModalState({ isOpen: true, tab: 'portfolio' })
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-orange-300 hover:text-white underline cursor-pointer"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      Admin Panel
                    </button>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleAdminSignOut()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <span className="text-xs text-slate-400">View-Only</span>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleAdminSignOut()}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Sign Out
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>Copyright © 2026 Pride Zenith Enterprises. All Rights Reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>{PZE_CONTACT.website}</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <p>
                Developed by{' '}
                <span className="font-semibold text-white">Tech Kosys</span>
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* SERVICE EXPLORE MORE MODAL */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1D3A]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedService.title}
        >
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="relative aspect-video w-full bg-[#0B1D3A] shrink-0">
              {selectedService.defaultImage ? (
                <MediaImage
                  src={selectedService.defaultImage}
                  alt={selectedService.title}
                  fallbackTitle={selectedService.title}
                  plateVariant={selectedService.plateVariant}
                  className={`w-full h-full object-cover ${
                    selectedService.imageClassName ?? 'object-center'
                  }`}
                />
              ) : (
                <ArchitecturalMediaPlate
                  variant={selectedService.plateVariant}
                  title={selectedService.title}
                  subtitle={selectedService.category}
                  className="w-full h-full"
                />
              )}
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/60 hover:bg-black/80 text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
              <div>
                <p className="text-xs font-semibold text-[#1D4ED8]">
                  {selectedService.index} <span aria-hidden="true">·</span>{' '}
                  {selectedService.category}
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0B1D3A] mt-1">
                  {selectedService.title}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                  {selectedService.detailedOverview}
                </p>
              </div>

              {selectedService.idealFor && selectedService.idealFor.length > 0 && (
                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Ideal Campaign Sectors
                  </p>
                  <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm font-medium text-[#0B1D3A]">
                    {selectedService.idealFor.map((sector, idx, list) => (
                      <React.Fragment key={sector}>
                        <span>{sector}</span>
                        {idx < list.length - 1 && (
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <a
                  href={buildServiceWhatsAppUrl(selectedService.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  Inquire on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={() => {
                    const title = selectedService.title;
                    setSelectedService(null);
                    scrollToContactWithPreset({ mediaType: title });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Request Media Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FULL-SCREEN PORTFOLIO LIGHTBOX */}
      <PortfolioLightbox
        items={lightboxState?.items ?? []}
        activeIndex={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIdx) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
        }
      />

      {/* ADMIN-ONLY UPLOAD & BRAND ASSET MANAGER MODAL */}
      <AssetManagerModal
        isOpen={assetModalState.isOpen}
        initialTab={assetModalState.tab}
        initialLocationId={assetModalState.locationId}
        user={currentUser}
        isAdmin={isAdmin}
        authReady={authReady}
        store={remoteStore}
        onStoreChanged={setRemoteStore}
        onSignIn={handleAdminSignIn}
        onSignOut={handleAdminSignOut}
        onClose={() => setAssetModalState((s) => ({ ...s, isOpen: false }))}
      />

      {/* FLOATING WHATSAPP BUTTON (FIXED BOTTOM-RIGHT ON EVERY VIEW) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pride Zenith Enterprises on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-12 sm:h-12 px-3.5 sm:px-5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white shadow-lg shadow-emerald-950/25 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#16A34A]"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
          WhatsApp Us
        </span>
      </a>
    </div>
  );
}
