export const PZE_CONTACT = {
  companyName: 'Pride Zenith Enterprises',
  shortName: 'PZE',
  positioning: 'PAN INDIA ADVERTISING SOLUTIONS',
  tagline: 'Creating Visibility. Building Brands. Delivering Impact.',
  established: 2015,
  address:
    'Inside Krishna Funland, Allhepur, Vrindavan, Mathura, Uttar Pradesh – 281121, India.',
  email: 'info@pridezenith.co.in',
  website: 'www.pridezenith.co.in',
  phoneDisplay: '+91 9610833551',
  whatsappNumber: '919610833551',
  defaultWhatsappMessage: `Hello Pride Zenith Enterprises,\n\nI am interested in your outdoor and transit advertising solutions. Please share your available advertising locations, media options and rates.\n\nThank you.`,
};

export interface OfficeContact {
  id: string;
  label: string;
  phoneDisplay: string;
  tel: string;
}

export const PZE_OFFICE_CONTACTS: OfficeContact[] = [
  {
    id: 'sales-marketing',
    label: 'Sales & Marketing',
    phoneDisplay: '+91 96108 33551',
    tel: '+919610833551',
  },
  {
    id: 'head-office',
    label: 'Head Office',
    phoneDisplay: '+91 84229 73103',
    tel: '+918422973103',
  },
  {
    id: 'solapur-branch',
    label: 'Solapur Branch',
    phoneDisplay: '+91 95795 92223',
    tel: '+919579592223',
  },
  {
    id: 'corporate-office',
    label: 'Corporate Office',
    phoneDisplay: '+91 70176 19137',
    tel: '+917017619137',
  },
  {
    id: 'rajasthan-branch',
    label: 'Rajasthan Branch',
    phoneDisplay: '+91 70604 53138',
    tel: '+917060453138',
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? PZE_CONTACT.defaultWhatsappMessage;
  return `https://wa.me/${PZE_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  return buildWhatsAppUrl(
    `Hello Pride Zenith Enterprises,\n\nI am interested in ${serviceTitle} across your media network. Please share available locations, formats, and rate details.\n\nThank you.`
  );
}

export function buildLocationWhatsAppUrl(locationName: string, format?: string): string {
  const formatText = format ? ` (${format})` : '';
  return buildWhatsAppUrl(
    `Hello Pride Zenith Enterprises,\n\nI would like to inquire about advertising availability at ${locationName}${formatText}. Please share inventory details and rates.\n\nThank you.`
  );
}

export const GENERATED_MEDIA_ASSETS = {
  heroStation: '/src/assets/images/hero_transit_station_1797493137408.jpg',
  metroIllustrative: '/src/assets/images/media_train_metro_wrap_1797493139919.jpg',
  airportConcourse: '/src/assets/images/media_airport_concourse_1797493141063.jpg',
} as const;

export const SITE_PHOTO_ASSETS = {
  // Rewari Junction (Haryana)
  rewariWaitingHallClean: '/assets/aistudio/rewari___2__4e3f4255.jpeg',
  rewariWaitingHallGps: '/assets/aistudio/rewari___1__5a33c460.jpeg',
  rewariPlatformPillar1: '/assets/aistudio/rewari___3__1be1379a.jpeg',
  rewariPlatformPillar2: '/assets/aistudio/rewari___4__9af6ef84.jpeg',

  // Nashik Road (Maharashtra)
  nashikFlange1: '/assets/aistudio/nashik___1__ebeee62f.jpeg',
  nashikFlange2: '/assets/aistudio/nashik___2__312673d0.jpeg',
  nashikFlange3: '/assets/aistudio/nashik___3__486ae015.jpeg',
  nashikFlange4: '/assets/aistudio/nashik___4__ab2e2569.jpeg',
  nashikFlange5: '/assets/aistudio/nashik___5__7736be08.jpeg',
  nashikFlange6: '/assets/aistudio/nashik___6__943c9cac.jpeg',

  // Manmad Junction (Maharashtra)
  manmadFlange1: '/assets/aistudio/manmaad__1__db434791.jpeg',
  manmadFlange2: '/assets/aistudio/manmaad__2__35e18ab8.jpeg',
  manmadFlange3: '/assets/aistudio/manmaad__3__8a227d10.jpeg',
  manmadFlange4: '/assets/aistudio/manmaad__4__2a9a60c4.jpeg',
  manmadFlange5: '/assets/aistudio/manmaad__5__d5983df1.jpeg',
  manmadFlange6: '/assets/aistudio/manmaad__6__a150bcfd.jpeg',
  manmadFlange7: '/assets/aistudio/manmaad__7__fe213e2c.jpeg',

  // Moradabad Division (Seohara, Garh Mukteshwar, Gajraula)
  moradabadSeoharaCrossing: '/assets/aistudio/moradabad__1__3a4f3945.jpeg',
  moradabadSeoharaUnipole: '/assets/aistudio/moradabad__2__0ac2649f.jpeg',
  moradabadGarhFatak: '/assets/aistudio/moradabad__3__16571b0c.jpeg',
  moradabadGarhSiyana: '/assets/aistudio/moradabad__4__00c0b687.jpeg',
  moradabadBhanpurRoad: '/assets/aistudio/moradabad__5__9434b7e8.jpeg',
  moradabadGajraula: '/assets/aistudio/moradabad__6__5afedb13.jpeg',
  moradabadGarhCrossing: '/assets/aistudio/moradabad__7__b17712f5.jpeg',
  moradabadNight1: '/assets/aistudio/moradabad__8__f358288a.jpeg',
  moradabadNightPze: '/assets/aistudio/moradabad__9__6ff32cc5.jpeg',

  // Lucknow (Uttar Pradesh)
  lucknowVikramaditya: '/assets/aistudio/lucknow__1__8bca7257.jpeg',
  lucknowHoarding2: '/assets/aistudio/lucknow__2__6e1f8e5c.jpeg',
  lucknowDilkusha: '/assets/aistudio/lucknow__3__1cc709aa.jpeg',

  // Jaipur Khatipura (Rajasthan)
  khatipuraUnipole3: '/assets/aistudio/khatipura___3__c6f75de7.jpeg',
  khatipuraUnipole4: '/assets/aistudio/khatipura___4__e44b4474.jpeg',
  khatipuraUnipole5: '/assets/aistudio/khatipura___5__a315e55e.jpeg',

  // Train Wraps — Kanpur & Lucknow Intercity
  trainKanpur1: '/assets/aistudio/train_intercity___1__8becd196.jpeg',
  trainKanpur2: '/assets/aistudio/train_intercity___2__ea244269.jpeg',
  trainLucknow3: '/assets/aistudio/train_intercity___3__8a51bfb6.jpeg',
  trainLucknowLhb4: '/assets/aistudio/train_intercity___4__2a20e37a.jpeg',
  trainLucknow5: '/assets/aistudio/train_intercity___5__760eb644.jpeg',
  trainKanpur6: '/assets/aistudio/train_intercity___6__4f997a0e.jpeg',
  trainKanpur7: '/assets/aistudio/train_intercity___7__89afe028.jpeg',
  trainKanpurClean8: '/assets/aistudio/train_intercity___8__023c91ad.jpeg',
  trainLucknow9: '/assets/aistudio/train_intercity___9__7d7de50e.jpeg',

  // Bus Advertising — Kanpur
  busKanpurWrap: '/assets/aistudio/bus_ad_5ededa6c.jpeg',
  busKanpurRear: '/assets/aistudio/bus_ad_16445465.png',

  // Agra Fort & Agra Cantt (Uttar Pradesh)
  agraFortUnipole1: '/assets/aistudio/agra_fort___1__c02c4e1f.jpeg',
  agraFortUnipole2: '/assets/aistudio/agra_fort___2__fb5aa68e.jpeg',
  agraFortUnipole3: '/assets/aistudio/agra_fort___3__cb95c9bf.jpeg',
  agraCanttFlange1: '/assets/aistudio/Agra_cantt__1__8616814f.jpeg',
  agraCanttFlange2: '/assets/aistudio/Agra_cantt__2__5b800f51.jpeg',
  agraCanttFlange3: '/assets/aistudio/Agra_cantt__3__d237794a.jpeg',
  agraCanttPillar4: '/assets/aistudio/Agra_cantt__4__1cc92bb6.jpeg',
  agraCanttExit5: '/assets/aistudio/Agra_cantt__5__bec9cc59.jpeg',
  agraCanttHall6: '/assets/aistudio/Agra_cantt__6__837ace7b.jpeg',
  agraCanttPillar7: '/assets/aistudio/Agra_cantt__7__e07dd9e9.jpeg',

  // Mathura Junction (Uttar Pradesh)
  mathuraPf1LightingGla: '/assets/aistudio/right_pane_ligting_board_evening_GLA_mathura_a030eab7.png',
  mathuraPf1LeftGla: '/assets/aistudio/plateform_no_1_mathura_railway_left_side_c9ede4d3.png',
  mathuraPf1LeftImperial: '/assets/aistudio/plateform_no_1_mathura_railway_left_side_84ca4273.png',
  mathuraPf1Canara1: '/assets/aistudio/mathura_jn_pf_1_CANARA_BANK_1fe50280.jpg',
  mathuraPf1Canara3: '/assets/aistudio/mathura_jn_pf_1_CANARA_BANK_3__54e336e5.jpg',
  mathuraPf1Lic2: '/assets/aistudio/mathura_jn_pf_1_LIC_2__633519be.jpg',
  mathuraPf1Lic4: '/assets/aistudio/mathura_jn_pf_1_LIC_4__350f2968.jpg',
  mathuraEscalatorBoi: '/assets/aistudio/mathura_jn_pf_1_BANK_OF_INDIA_9__47495248.jpg',
  mathuraConcourseBoi: '/assets/aistudio/mathura_boi_087f9bf8.jpeg',

  // Bhusawal Junction (Maharashtra)
  bhusawalBoard5: '/assets/aistudio/Bhusawal__5__027f0f10.jpeg',
  bhusawalBoard6: '/assets/aistudio/Bhusawal__6__93469635.jpeg',
  bhusawalBoard7: '/assets/aistudio/Bhusawal__7__77589328.jpeg',
  bhusawalBoard8: '/assets/aistudio/Bhusawal__8__cd15aa9d.jpeg',

  // Akola Junction (Maharashtra)
  akolaFlange1: '/assets/aistudio/Akola__1__07e8e525.jpeg',
  akolaFlange2: '/assets/aistudio/Akola__2__b8b888b5.jpeg',
  akolaFlange3: '/assets/aistudio/Akola__3__912cc21e.jpeg',
  akolaFlange4: '/assets/aistudio/Akola__4__77dc37ed.jpeg',
} as const;

export type ServicePlateVariant =
  | 'railway'
  | 'led-flange'
  | 'station-branding'
  | 'train-wrap'
  | 'bus'
  | 'metro'
  | 'airport'
  | 'unipole'
  | 'hoarding'
  | 'glow-sign'
  | 'highway'
  | 'planning';

export interface AdvertisingService {
  id: string;
  index: string;
  title: string;
  category: string;
  shortDescription: string;
  detailedOverview: string;
  idealFor?: string[];
  defaultImage?: string;
  imageClassName?: string;
  plateVariant: ServicePlateVariant;
}

export const ADVERTISING_SERVICES: AdvertisingService[] = [
  {
    id: 'railway-station-advertising',
    index: '01',
    title: 'Railway Station Advertising',
    category: 'Railway Media · Mathura Jn.',
    shortDescription:
      'High-dwell platform, concourse, and circulating area displays reaching thousands of daily rail passengers.',
    detailedOverview:
      'Comprehensive railway station media placements positioned across entry plazas, ticket counters, foot-over bridges, and high-traffic platforms for sustained brand recall.',
    idealFor: ['FMCG & Retail', 'Banking & FinTech', 'Consumer Durables', 'Regional Launches'],
    defaultImage: SITE_PHOTO_ASSETS.mathuraPf1Canara1,
    imageClassName: 'object-[50%_38%]',
    plateVariant: 'railway',
  },
  {
    id: 'led-advertising-flanges',
    index: '02',
    title: 'LED Advertising Flanges',
    category: 'Illuminated Displays · Agra Cantt',
    shortDescription:
      'Double-sided backlit LED flanges mounted along station pillars for uninterrupted 24/7 passenger visibility.',
    detailedOverview:
      'Precision-fabricated double-sided LED flange units engineered for uniform luminance across day and night commuter peaks, delivering crisp visual contrast down station corridors.',
    idealFor: ['National Brands', 'Telecom & Electronics', 'Healthcare', 'E-Commerce'],
    defaultImage: SITE_PHOTO_ASSETS.agraCanttFlange1,
    imageClassName: 'object-[50%_28%]',
    plateVariant: 'led-flange',
  },
  {
    id: 'railway-station-branding',
    index: '03',
    title: 'Railway Station Branding',
    category: 'Station Takeover · Mathura Jn.',
    shortDescription:
      'Coordinated station-wide brand environments spanning pillars, footbridges, and facade panels.',
    detailedOverview:
      'End-to-end station domination packages combining synchronized visual themes across circulating zones, waiting halls, and platform architecture.',
    idealFor: ['Product Launches', 'BFSI Campaigns', 'Festive Drives', 'Institutional Branding'],
    defaultImage: SITE_PHOTO_ASSETS.mathuraConcourseBoi,
    imageClassName: 'object-[50%_35%]',
    plateVariant: 'station-branding',
  },
  {
    id: 'train-advertising-wraps',
    index: '04',
    title: 'Train Advertising & Train Wraps',
    category: 'Transit Media · Kanpur – Lucknow',
    shortDescription:
      'Exterior coach vinyl wraps and interior panel branding turning intercity rail corridors into moving billboards.',
    detailedOverview:
      'High-durability weather-resistant train wraps and interior coach panels delivering multi-state exposure across major rail routes and urban commuter lines.',
    idealFor: ['PAN India Reach', 'FMCG', 'Apparel & Lifestyle', 'Automotive'],
    defaultImage: SITE_PHOTO_ASSETS.trainKanpurClean8,
    imageClassName: 'object-center',
    plateVariant: 'train-wrap',
  },
  {
    id: 'bus-advertising',
    index: '05',
    title: 'Bus Advertising',
    category: 'Urban Transit · Kanpur City Bus',
    shortDescription:
      'Full-body bus wraps, side panels, and back displays moving continuously through dense commercial districts.',
    detailedOverview:
      'Street-level mobile visibility across city transport fleets and intercity buses, capturing pedestrian, two-wheeler, and commuter attention across key market zones.',
    idealFor: ['Local & Regional Retail', 'Real Estate', 'Education', 'Healthcare'],
    defaultImage: SITE_PHOTO_ASSETS.busKanpurWrap,
    imageClassName: 'object-center',
    plateVariant: 'bus',
  },
  {
    id: 'metro-advertising',
    index: '06',
    title: 'Metro Advertising',
    category: 'Urban Transit',
    shortDescription:
      'Modern metro station panels, platform screen displays, and coach wraps targeting urban professionals.',
    detailedOverview:
      'High-frequency exposure across urban rapid transit corridors, connecting brands with daily office commuters, shoppers, and young professionals.',
    idealFor: ['FinTech & Tech', 'Retail', 'Education', 'Consumer Services'],
    defaultImage: GENERATED_MEDIA_ASSETS.metroIllustrative,
    plateVariant: 'metro',
  },
  {
    id: 'airport-advertising',
    index: '07',
    title: 'Airport Advertising',
    category: 'Aviation Media',
    shortDescription:
      'Backlit terminal walls, baggage claim panels, and digital totems reaching high-intent air travelers.',
    detailedOverview:
      'Premium departure, arrival, and lounge media formats designed for high-impact brand stature among business travelers and affluent flyers.',
    idealFor: ['Luxury & Lifestyle', 'Corporate & Tech', 'Real Estate', 'Hospitality'],
    defaultImage: GENERATED_MEDIA_ASSETS.airportConcourse,
    plateVariant: 'airport',
  },
  {
    id: 'unipole-hoardings',
    index: '08',
    title: 'Unipole Hoardings',
    category: 'Outdoor Structures · Agra Fort',
    shortDescription:
      'Elevated single-pole steel display structures engineered for unobstructed long-distance sightlines.',
    detailedOverview:
      'Heavy-duty fabricated unipole hoardings placed at prime arterial junctions and expressway approaches for clean, commanding sky-line brand presence.',
    idealFor: ['Real Estate', 'Jewellery & Retail', 'Automotive', 'Consumer Brands'],
    defaultImage: SITE_PHOTO_ASSETS.agraFortUnipole1,
    imageClassName: 'object-[50%_38%]',
    plateVariant: 'unipole',
  },
  {
    id: 'outdoor-hoardings',
    index: '09',
    title: 'Outdoor Hoardings',
    category: 'Large Format OOH · Lucknow',
    shortDescription:
      'Prime large-format billboards positioned at high-density city intersections, markets, and commercial corridors.',
    detailedOverview:
      'Strategically oriented rooftop and roadside hoardings with high-output floodlight illumination ensuring round-the-clock urban prominence.',
    idealFor: ['City-Wide Campaigns', 'Retail Chains', 'Events & Exhibitions', 'FMCG'],
    defaultImage: SITE_PHOTO_ASSETS.lucknowVikramaditya,
    imageClassName: 'object-[50%_28%]',
    plateVariant: 'hoarding',
  },
  {
    id: 'glow-sign-boards',
    index: '10',
    title: 'Glow Sign Boards',
    category: 'Illuminated Signage · Mathura & Rewari',
    shortDescription:
      'Custom backlit fascia, station lighting boards, and commercial glow signage built for high clarity.',
    detailedOverview:
      'Precision-built illuminated backlit boards and glow displays across railway waiting halls, platforms, and commercial frontage.',
    idealFor: ['Universities', 'Hospitals', 'Hotels & Hospitality', 'Retail Brands'],
    defaultImage: SITE_PHOTO_ASSETS.mathuraPf1LightingGla,
    imageClassName: 'object-center',
    plateVariant: 'glow-sign',
  },
  {
    id: 'highway-advertising',
    index: '11',
    title: 'Highway Advertising',
    category: 'Corridor Media · Moradabad Division',
    shortDescription:
      'High-impact roadside unipoles and crossing hoardings along high-traffic state corridors and rail fataks.',
    detailedOverview:
      'Continuous intercity brand visibility across railway level crossings, approach roads, and busy regional market routes.',
    idealFor: ['Retail Outlets', 'BFSI', 'FMCG', 'Regional Distributors'],
    defaultImage: SITE_PHOTO_ASSETS.moradabadNightPze,
    imageClassName: 'object-[50%_28%]',
    plateVariant: 'highway',
  },
  {
    id: 'media-planning-campaign-management',
    index: '12',
    title: 'Media Planning & Campaign Management',
    category: 'End-to-End Execution · Jaipur Khatipura',
    shortDescription:
      'Site auditing, route mapping, structural fabrication, printing, installation, and campaign monitoring.',
    detailedOverview:
      'Single-point campaign governance from media mix planning and statutory compliance through in-house fabrication, rapid mounting, and GPS-verified proof of display.',
    idealFor: ['Multi-City Rollouts', 'Turnkey Brand Launches', 'Agency Partnerships'],
    defaultImage: SITE_PHOTO_ASSETS.khatipuraUnipole4,
    imageClassName: 'object-[50%_22%]',
    plateVariant: 'planning',
  },
];

export type PortfolioCategory =
  | 'All'
  | 'Railway LED Flanges'
  | 'Station Branding'
  | 'Unipoles'
  | 'Outdoor Hoardings'
  | 'Glow Sign Boards'
  | 'Transit Advertising'
  | 'Highway Advertising';

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  'All',
  'Railway LED Flanges',
  'Station Branding',
  'Unipoles',
  'Outdoor Hoardings',
  'Glow Sign Boards',
  'Transit Advertising',
  'Highway Advertising',
];

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  description: string;
  imageUrl: string;
  imagePosition?: string;
  isActualSitePhoto: boolean;
  featuredSpan?: 'wide' | 'standard';
}

export const ACTUAL_SITE_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'pze-mathura-pf1-lighting',
    title: 'Mathura Junction PF-1 Illuminated Wall Boards',
    category: 'Glow Sign Boards',
    location: 'Mathura Junction, Uttar Pradesh',
    description:
      'Continuous sequence of high-brightness backlit wall boards along Platform No. 1 serving intercity passengers and daily travelers.',
    imageUrl: SITE_PHOTO_ASSETS.mathuraPf1LightingGla,
    imagePosition: 'object-center',
    isActualSitePhoto: true,
    featuredSpan: 'wide',
  },
  {
    id: 'pze-kanpur-train-wrap-8',
    title: 'Intercity Express Full Coach Vinyl Wrap (225231/C)',
    category: 'Transit Advertising',
    location: 'Kanpur & Lucknow Rail Route, UP',
    description:
      'Full exterior side-panel branding on North Central Railway Chair Car operating along high-frequency Kanpur–Lucknow rail corridors.',
    imageUrl: SITE_PHOTO_ASSETS.trainKanpurClean8,
    imagePosition: 'object-center',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-kanpur-bus-wrap',
    title: 'Kanpur City Transport Full-Body Bus Wrap',
    category: 'Transit Advertising',
    location: 'Kanpur, Uttar Pradesh',
    description:
      'Moving street-level brand visibility covering side panels and header glass across busy commercial routes in Kanpur.',
    imageUrl: SITE_PHOTO_ASSETS.busKanpurWrap,
    imagePosition: 'object-center',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-agra-cantt-pf6-flanges',
    title: 'Agra Cantt PF-6 Circular LED Flange Corridor',
    category: 'Railway LED Flanges',
    location: 'Agra Cantt Railway Station, UP',
    description:
      'Double-sided circular illuminated LED flanges suspended down Platform 6 roof trusses for crisp multi-coach sightlines.',
    imageUrl: SITE_PHOTO_ASSETS.agraCanttFlange1,
    imagePosition: 'object-[50%_26%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-nashik-led-flanges',
    title: 'Nashik Road Station Circular LED Flanges',
    category: 'Railway LED Flanges',
    location: 'Nashik, Maharashtra',
    description:
      'Synchronized line of glowing circular LED flanges mounted along main passenger platforms at Nashik Road Railway Station.',
    imageUrl: SITE_PHOTO_ASSETS.nashikFlange1,
    imagePosition: 'object-[50%_24%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-lucknow-vikramaditya',
    title: 'Vikramaditya Marg Large-Format Gantry Hoarding',
    category: 'Outdoor Hoardings',
    location: 'Lucknow, Uttar Pradesh',
    description:
      'Wide-span elevated gantry hoarding commanding traffic near Bandariya Bag & Gulistan Colony arterial roads in Lucknow.',
    imageUrl: SITE_PHOTO_ASSETS.lucknowVikramaditya,
    imagePosition: 'object-[50%_28%]',
    isActualSitePhoto: true,
    featuredSpan: 'wide',
  },
  {
    id: 'pze-khatipura-unipole',
    title: 'Jaipur Khatipura Terminal Parking Unipole',
    category: 'Unipoles',
    location: 'Jaipur (Khatipura), Rajasthan',
    description:
      'Single-pole steel unipole installation positioned directly overlooking station parking and passenger entry approaches.',
    imageUrl: SITE_PHOTO_ASSETS.khatipuraUnipole4,
    imagePosition: 'object-[50%_22%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-agra-fort-unipole',
    title: 'Agra Fort Approach Prime Steel Unipole',
    category: 'Unipoles',
    location: 'Agra Fort, Uttar Pradesh',
    description:
      'Unobstructed roadside unipole hoarding capturing heritage-corridor commuters, autos, and tourist footfall outside Agra Fort.',
    imageUrl: SITE_PHOTO_ASSETS.agraFortUnipole1,
    imagePosition: 'object-[50%_38%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-rewari-waiting-hall-led',
    title: 'Rewari Junction Waiting Hall Illuminated Pillar',
    category: 'Glow Sign Boards',
    location: 'Rewari Junction, Haryana',
    description:
      'High-clarity backlit pillar board inside the Rewari Junction waiting hall delivering continuous indoor commuter recall.',
    imageUrl: SITE_PHOTO_ASSETS.rewariWaitingHallClean,
    imagePosition: 'object-[50%_36%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-manmad-pf3-flanges',
    title: 'Manmad Junction PF-3 Circular LED Flanges',
    category: 'Railway LED Flanges',
    location: 'Manmad, Maharashtra',
    description:
      'Elevated circular LED flanges spanning Platform 3 overhead canopies at one of Central Railway’s busiest transfer hubs.',
    imageUrl: SITE_PHOTO_ASSETS.manmadFlange1,
    imagePosition: 'object-[50%_26%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-mathura-pf1-canara',
    title: 'Mathura Junction PF-1 Backlit Platform Pillars',
    category: 'Station Branding',
    location: 'Mathura Junction, UP',
    description:
      'Four-sided illuminated platform pillar display boxes surrounded by high-density boarding crowds on Platform 1.',
    imageUrl: SITE_PHOTO_ASSETS.mathuraPf1Canara1,
    imagePosition: 'object-[50%_40%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-mathura-concourse-boi',
    title: 'Mathura Pedestrian Overpass & Concourse Wall Branding',
    category: 'Station Branding',
    location: 'Mathura Junction, UP',
    description:
      'Large-scale wall branding inside passenger circulation passages at Mathura Junction for uninterrupted close-range reading.',
    imageUrl: SITE_PHOTO_ASSETS.mathuraConcourseBoi,
    imagePosition: 'object-[50%_35%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-moradabad-seohara-night',
    title: 'Seohara Rail FOB Illuminated Unipole (PZE Site)',
    category: 'Highway Advertising',
    location: 'Seohara · Moradabad Division, UP',
    description:
      'Floodlit steel unipole next to Seohara Station foot-over bridge featuring PZE structural identification and clear night legibility.',
    imageUrl: SITE_PHOTO_ASSETS.moradabadNightPze,
    imagePosition: 'object-[50%_28%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-moradabad-garh-crossing',
    title: 'Garh Mukteshwar Railway Fatak Highway Unipole',
    category: 'Highway Advertising',
    location: 'Garh Mukteshwar · Moradabad Division, UP',
    description:
      'Strategic unipole placement overlooking slow-moving cars, buses, and commuters along Siyana–Garh Mukteshwar crossing.',
    imageUrl: SITE_PHOTO_ASSETS.moradabadGarhFatak,
    imagePosition: 'object-[50%_28%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-lucknow-lhb-train',
    title: 'Lucknow Charbagh LHB Chair Car Exterior Wrap',
    category: 'Transit Advertising',
    location: 'Lucknow Charbagh & Kanpur, UP',
    description:
      'Vibrant full-length vinyl branding across red LHB Chair Car coaches serving daily intercity rail traffic.',
    imageUrl: SITE_PHOTO_ASSETS.trainLucknowLhb4,
    imagePosition: 'object-[50%_36%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-agra-cantt-pf1-combo',
    title: 'Agra Cantt PF-1 Pillar LED Box & Circular Flange',
    category: 'Railway LED Flanges',
    location: 'Agra Cantt Railway Station, UP',
    description:
      'Dual-level illumination pairing overhead circular LED flanges with vertical pillar lightboxes right at coach boarding bays.',
    imageUrl: SITE_PHOTO_ASSETS.agraCanttPillar4,
    imagePosition: 'object-[50%_32%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-rewari-platform-pillar',
    title: 'Rewari Junction Platform Backlit Column Display',
    category: 'Glow Sign Boards',
    location: 'Rewari Junction, Haryana',
    description:
      'Backlit pillar box positioned beside seating bays and ticketing signage on main passenger platforms at Rewari Jn.',
    imageUrl: SITE_PHOTO_ASSETS.rewariPlatformPillar1,
    imagePosition: 'object-[50%_34%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-kanpur-bus-rear',
    title: 'Kanpur Urban Bus Rear Display Panel',
    category: 'Transit Advertising',
    location: 'Kanpur, Uttar Pradesh',
    description:
      'Eye-level rear transit panel targeting following motorists and two-wheeler commuters across Kanpur city intersections.',
    imageUrl: SITE_PHOTO_ASSETS.busKanpurRear,
    imagePosition: 'object-[50%_40%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-lucknow-dilkusha-hoarding',
    title: 'Dilkusha Corridor Overhead Hoarding',
    category: 'Outdoor Hoardings',
    location: 'Lucknow, Uttar Pradesh',
    description:
      'Prominent roadside billboard structure stationed at Dilkusha Cabin crossing corridors in Lucknow.',
    imageUrl: SITE_PHOTO_ASSETS.lucknowDilkusha,
    imagePosition: 'object-[50%_28%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-mathura-pf1-left-wall',
    title: 'Mathura Junction Platform 1 Concourse Wall Panels',
    category: 'Station Branding',
    location: 'Mathura Junction, UP',
    description:
      'Large horizontal backlit panels running continuously above passenger waiting areas on Platform 1.',
    imageUrl: SITE_PHOTO_ASSETS.mathuraPf1LeftGla,
    imagePosition: 'object-center',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-akola-led-flanges',
    title: 'Akola Junction Night-Illuminated Circular LED Flanges',
    category: 'Railway LED Flanges',
    location: 'Akola Junction, Maharashtra',
    description:
      'Series of circular double-sided LED flanges suspended alongside digital coach indicator boards on main platforms at Akola Jn.',
    imageUrl: SITE_PHOTO_ASSETS.akolaFlange2,
    imagePosition: 'object-[50%_26%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
  {
    id: 'pze-bhusawal-backlit-boards',
    title: 'Bhusawal Junction Backlit Platform Display Frames',
    category: 'Glow Sign Boards',
    location: 'Bhusawal Junction, Maharashtra',
    description:
      'Aluminum-framed backlit passenger concourse and platform display boards at Central Railway’s busy Bhusawal divisional hub.',
    imageUrl: SITE_PHOTO_ASSETS.bhusawalBoard7,
    imagePosition: 'object-[50%_18%]',
    isActualSitePhoto: true,
    featuredSpan: 'standard',
  },
];

export interface CitySitePhoto {
  title: string;
  format: string;
  imageUrl: string;
  imagePosition?: string;
}

export interface NetworkCity {
  id: string;
  name: string;
  stateId: 'maharashtra' | 'uttar-pradesh' | 'rajasthan' | 'haryana';
  stateName: string;
  formats: string[];
  highlight: string;
  mapX: number;
  mapY: number;
  featuredLocationId?: string;
  sitePhotos?: CitySitePhoto[];
}

export interface NetworkState {
  id: 'maharashtra' | 'uttar-pradesh' | 'rajasthan' | 'haryana';
  name: string;
  code: string;
  summary: string;
}

export const NETWORK_STATES: NetworkState[] = [
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    code: 'MH',
    summary: 'Major railway junctions and urban commercial markets across 6 key cities.',
  },
  {
    id: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    code: 'UP',
    summary: 'Railway hubs, Kanpur bus & train wraps, and highway unipoles anchored from Mathura.',
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    code: 'RJ',
    summary: 'High-visibility unipole and transit media presence in Jaipur (Khatipura).',
  },
  {
    id: 'haryana',
    name: 'Haryana',
    code: 'HR',
    summary: 'Key rail junction LED display infrastructure serving NCR & western rail corridors.',
  },
];

export const NETWORK_CITIES: NetworkCity[] = [
  {
    id: 'navi-mumbai',
    name: 'Navi Mumbai',
    stateId: 'maharashtra',
    stateName: 'Maharashtra',
    formats: ['Outdoor Hoardings', 'Transit Media', 'Glow Sign Boards'],
    highlight: 'High-growth commercial and commuter corridors across Navi Mumbai nodes.',
    mapX: 205,
    mapY: 505,
  },
  {
    id: 'nashik',
    name: 'Nashik',
    stateId: 'maharashtra',
    stateName: 'Maharashtra',
    formats: ['Railway LED Flanges', 'Railway Station Advertising', 'Station Branding'],
    highlight: 'Circular backlit LED flanges installed along busy passenger platforms at Nashik Road.',
    mapX: 245,
    mapY: 472,
    sitePhotos: [
      {
        title: 'Nashik Road PF-1 Circular LED Flanges',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.nashikFlange1,
        imagePosition: 'object-[50%_24%]',
      },
      {
        title: 'Nashik Platform Illuminated LED Flange Line',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.nashikFlange2,
        imagePosition: 'object-[50%_24%]',
      },
    ],
  },
  {
    id: 'manmad',
    name: 'Manmad',
    stateId: 'maharashtra',
    stateName: 'Maharashtra',
    formats: ['Railway LED Flanges', 'Station Branding'],
    highlight: 'Busy central railway junction featuring platform-wide circular LED flanges.',
    mapX: 278,
    mapY: 462,
    sitePhotos: [
      {
        title: 'Manmad Junction PF-3 Circular LED Flanges',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.manmadFlange1,
        imagePosition: 'object-[50%_24%]',
      },
      {
        title: 'Manmad Station Platform LED Displays',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.manmadFlange3,
        imagePosition: 'object-[50%_24%]',
      },
    ],
  },
  {
    id: 'bhusawal',
    name: 'Bhusawal',
    stateId: 'maharashtra',
    stateName: 'Maharashtra',
    formats: ['Railway Advertising', 'Station Branding', 'Backlit Boards'],
    highlight: 'Divisional railway headquarters junction with strong long-distance passenger footfall.',
    mapX: 318,
    mapY: 452,
    featuredLocationId: 'bhusawal-junction',
    sitePhotos: [
      {
        title: 'Bhusawal Platform Backlit Display Frame — Gateway Visual',
        format: 'Glow Sign Boards',
        imageUrl: SITE_PHOTO_ASSETS.bhusawalBoard7,
        imagePosition: 'object-[50%_18%]',
      },
      {
        title: 'Bhusawal Platform Backlit Display Frame — Nature Visual',
        format: 'Glow Sign Boards',
        imageUrl: SITE_PHOTO_ASSETS.bhusawalBoard6,
        imagePosition: 'object-[50%_18%]',
      },
      {
        title: 'Bhusawal Platform Backlit Display Frame — Heritage Visual',
        format: 'Glow Sign Boards',
        imageUrl: SITE_PHOTO_ASSETS.bhusawalBoard5,
        imagePosition: 'object-[50%_18%]',
      },
    ],
  },
  {
    id: 'akola',
    name: 'Akola',
    stateId: 'maharashtra',
    stateName: 'Maharashtra',
    formats: ['Railway LED Flanges', 'Railway Station Advertising', 'Outdoor Hoardings'],
    highlight: 'Key Vidarbha rail hub on the Howrah–Nagpur–Mumbai line featuring illuminated circular LED flanges.',
    mapX: 362,
    mapY: 465,
    featuredLocationId: 'akola-junction',
    sitePhotos: [
      {
        title: 'Akola Junction Platform Circular LED Flanges',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.akolaFlange2,
        imagePosition: 'object-[50%_26%]',
      },
      {
        title: 'Akola Junction Overhead LED Flange Corridor',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.akolaFlange1,
        imagePosition: 'object-[50%_26%]',
      },
      {
        title: 'Akola Platform Coach Bay LED Flanges',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.akolaFlange3,
        imagePosition: 'object-[50%_26%]',
      },
    ],
  },
  {
    id: 'solapur',
    name: 'Solapur',
    stateId: 'maharashtra',
    stateName: 'Maharashtra',
    formats: ['LED Advertising Flanges', 'Railway Station Branding'],
    highlight: 'Prominent Central Railway junction with illuminated LED flange inventory.',
    mapX: 292,
    mapY: 545,
    featuredLocationId: 'solapur-station',
  },
  {
    id: 'mathura',
    name: 'Mathura',
    stateId: 'uttar-pradesh',
    stateName: 'Uttar Pradesh',
    formats: ['Backlit Wall Boards', 'Platform Pillar LEDs', 'Concourse Branding'],
    highlight: 'Major rail junction and PZE Head Office base serving year-round pilgrim and intercity travel.',
    mapX: 332,
    mapY: 262,
    featuredLocationId: 'mathura-junction',
    sitePhotos: [
      {
        title: 'Mathura Junction PF-1 Illuminated Wall Boards',
        format: 'Glow Sign Boards',
        imageUrl: SITE_PHOTO_ASSETS.mathuraPf1LightingGla,
        imagePosition: 'object-center',
      },
      {
        title: 'Mathura Junction PF-1 Canara Bank Pillar Box',
        format: 'Station Branding',
        imageUrl: SITE_PHOTO_ASSETS.mathuraPf1Canara1,
        imagePosition: 'object-[50%_40%]',
      },
      {
        title: 'Mathura Pedestrian Overpass Wall Branding',
        format: 'Station Branding',
        imageUrl: SITE_PHOTO_ASSETS.mathuraConcourseBoi,
        imagePosition: 'object-[50%_35%]',
      },
    ],
  },
  {
    id: 'agra',
    name: 'Agra',
    stateId: 'uttar-pradesh',
    stateName: 'Uttar Pradesh',
    formats: ['Agra Cantt LED Flanges', 'Agra Fort Unipoles', 'Station Pillar Displays'],
    highlight: 'Circular LED flanges inside Agra Cantt station paired with prime outdoor unipoles at Agra Fort.',
    mapX: 344,
    mapY: 282,
    featuredLocationId: 'agra-cantt',
    sitePhotos: [
      {
        title: 'Agra Cantt PF-6 Circular LED Flanges',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.agraCanttFlange1,
        imagePosition: 'object-[50%_26%]',
      },
      {
        title: 'Agra Fort Outdoor Unipole Hoarding',
        format: 'Unipoles',
        imageUrl: SITE_PHOTO_ASSETS.agraFortUnipole1,
        imagePosition: 'object-[50%_38%]',
      },
      {
        title: 'Agra Cantt PF-1 Pillar Illuminated Flange',
        format: 'Railway LED Flanges',
        imageUrl: SITE_PHOTO_ASSETS.agraCanttPillar4,
        imagePosition: 'object-[50%_32%]',
      },
    ],
  },
  {
    id: 'moradabad',
    name: 'Moradabad Division',
    stateId: 'uttar-pradesh',
    stateName: 'Uttar Pradesh',
    formats: ['Highway Unipoles', 'Railway Crossing Hoardings', 'Outdoor Media'],
    highlight: 'Active roadside unipoles & crossing hoardings across Seohara, Garh Mukteshwar, and Gajraula.',
    mapX: 366,
    mapY: 215,
    sitePhotos: [
      {
        title: 'Seohara Rail FOB Illuminated Unipole (PZE)',
        format: 'Highway Advertising',
        imageUrl: SITE_PHOTO_ASSETS.moradabadNightPze,
        imagePosition: 'object-[50%_28%]',
      },
      {
        title: 'Garh Mukteshwar Siyana Crossing Unipole',
        format: 'Highway Advertising',
        imageUrl: SITE_PHOTO_ASSETS.moradabadGarhFatak,
        imagePosition: 'object-[50%_28%]',
      },
    ],
  },
  {
    id: 'kanpur',
    name: 'Kanpur',
    stateId: 'uttar-pradesh',
    stateName: 'Uttar Pradesh',
    formats: ['Train Advertising & Wraps', 'Bus Advertising', 'Transit Media'],
    highlight: 'High-frequency city transport bus wraps and Kanpur–Lucknow intercity railway coach wraps.',
    mapX: 406,
    mapY: 294,
    featuredLocationId: 'kanpur-transit',
    sitePhotos: [
      {
        title: 'Kanpur City Transport Full Bus Wrap',
        format: 'Bus Advertising',
        imageUrl: SITE_PHOTO_ASSETS.busKanpurWrap,
        imagePosition: 'object-center',
      },
      {
        title: 'Kanpur Intercity Express Coach Vinyl Wrap',
        format: 'Train Advertising & Wraps',
        imageUrl: SITE_PHOTO_ASSETS.trainKanpurClean8,
        imagePosition: 'object-center',
      },
      {
        title: 'Kanpur City Bus Rear Panel Display',
        format: 'Bus Advertising',
        imageUrl: SITE_PHOTO_ASSETS.busKanpurRear,
        imagePosition: 'object-[50%_40%]',
      },
    ],
  },
  {
    id: 'lucknow',
    name: 'Lucknow',
    stateId: 'uttar-pradesh',
    stateName: 'Uttar Pradesh',
    formats: ['Outdoor Hoardings', 'Train Wraps (Charbagh)', 'Gantry Structures'],
    highlight: 'State capital urban hoardings at Vikramaditya Marg & Dilkusha plus LHB train wraps at Charbagh.',
    mapX: 432,
    mapY: 274,
    featuredLocationId: 'lucknow-hoardings',
    sitePhotos: [
      {
        title: 'Vikramaditya Marg Large-Format Gantry Hoarding',
        format: 'Outdoor Hoardings',
        imageUrl: SITE_PHOTO_ASSETS.lucknowVikramaditya,
        imagePosition: 'object-[50%_28%]',
      },
      {
        title: 'Lucknow Charbagh LHB Chair Car Wrap',
        format: 'Train Advertising & Wraps',
        imageUrl: SITE_PHOTO_ASSETS.trainLucknowLhb4,
        imagePosition: 'object-[50%_36%]',
      },
    ],
  },
  {
    id: 'jaipur-khatipura',
    name: 'Jaipur (Khatipura)',
    stateId: 'rajasthan',
    stateName: 'Rajasthan',
    formats: ['Unipole Advertising', 'Station Parking Media'],
    highlight: 'Elevated steel unipoles capturing terminal traffic at the fast-growing Khatipura junction.',
    mapX: 274,
    mapY: 276,
    featuredLocationId: 'jaipur-khatipura',
    sitePhotos: [
      {
        title: 'Jaipur Khatipura Terminal Parking Unipole',
        format: 'Unipoles',
        imageUrl: SITE_PHOTO_ASSETS.khatipuraUnipole4,
        imagePosition: 'object-[50%_22%]',
      },
      {
        title: 'Khatipura Station Entry Approach Unipole',
        format: 'Unipoles',
        imageUrl: SITE_PHOTO_ASSETS.khatipuraUnipole5,
        imagePosition: 'object-[50%_28%]',
      },
    ],
  },
  {
    id: 'rewari',
    name: 'Rewari',
    stateId: 'haryana',
    stateName: 'Haryana',
    formats: ['LED Display Advertising', 'Waiting Hall & Platform Pillars'],
    highlight: 'Illuminated LED pillar boards inside Rewari Junction waiting halls and passenger platforms.',
    mapX: 304,
    mapY: 224,
    featuredLocationId: 'rewari-junction',
    sitePhotos: [
      {
        title: 'Rewari Waiting Hall Illuminated LED Pillar',
        format: 'LED Display Advertising',
        imageUrl: SITE_PHOTO_ASSETS.rewariWaitingHallClean,
        imagePosition: 'object-[50%_36%]',
      },
      {
        title: 'Rewari Platform Illuminated Column Display',
        format: 'LED Display Advertising',
        imageUrl: SITE_PHOTO_ASSETS.rewariPlatformPillar1,
        imagePosition: 'object-[50%_34%]',
      },
    ],
  },
];

export interface FeaturedLocation {
  id: string;
  locationName: string;
  city: string;
  state: string;
  format: string;
  description: string;
  plateVariant: ServicePlateVariant;
  defaultImage?: string;
  imagePosition?: string;
  verifiedSiteCount?: number;
}

export const FEATURED_LOCATIONS: FeaturedLocation[] = [
  {
    id: 'mathura-junction',
    locationName: 'Mathura Junction',
    city: 'Mathura',
    state: 'Uttar Pradesh',
    format: 'Backlit Boards & Pillar Displays',
    description:
      'Illuminated Platform 1 wall lightboxes, backlit pillar displays, and pedestrian overpass branding at one of North India’s busiest junctions.',
    plateVariant: 'railway',
    defaultImage: SITE_PHOTO_ASSETS.mathuraPf1LightingGla,
    imagePosition: 'object-center',
    verifiedSiteCount: 8,
  },
  {
    id: 'agra-cantt',
    locationName: 'Agra Cantt & Agra Fort',
    city: 'Agra',
    state: 'Uttar Pradesh',
    format: 'LED Flanges & Unipoles',
    description:
      'Circular backlit LED flanges across Agra Cantt platforms combined with prime roadside unipole hoardings outside Agra Fort.',
    plateVariant: 'led-flange',
    defaultImage: SITE_PHOTO_ASSETS.agraCanttFlange1,
    imagePosition: 'object-[50%_26%]',
    verifiedSiteCount: 10,
  },
  {
    id: 'kanpur-transit',
    locationName: 'Kanpur Transit Network',
    city: 'Kanpur',
    state: 'Uttar Pradesh',
    format: 'Bus Advertising & Train Wraps',
    description:
      'Full-body Kanpur City Transport bus wraps and exterior intercity train wraps delivering continuous citywide and corridor visibility.',
    plateVariant: 'bus',
    defaultImage: SITE_PHOTO_ASSETS.busKanpurWrap,
    imagePosition: 'object-center',
    verifiedSiteCount: 7,
  },
  {
    id: 'rewari-junction',
    locationName: 'Rewari Junction',
    city: 'Rewari',
    state: 'Haryana',
    format: 'LED Display Advertising',
    description:
      'Bright illuminated LED pillar displays across waiting halls and passenger platforms connecting NCR commuter lines with western rail routes.',
    plateVariant: 'led-flange',
    defaultImage: SITE_PHOTO_ASSETS.rewariWaitingHallClean,
    imagePosition: 'object-[50%_36%]',
    verifiedSiteCount: 4,
  },
  {
    id: 'lucknow-hoardings',
    locationName: 'Lucknow',
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    format: 'Outdoor Hoardings & Train Wraps',
    description:
      'Large-format gantry and roadside hoardings at Vikramaditya Marg & Dilkusha alongside Charbagh intercity train coach branding.',
    plateVariant: 'hoarding',
    defaultImage: SITE_PHOTO_ASSETS.lucknowVikramaditya,
    imagePosition: 'object-[50%_28%]',
    verifiedSiteCount: 7,
  },
  {
    id: 'jaipur-khatipura',
    locationName: 'Jaipur Khatipura',
    city: 'Jaipur',
    state: 'Rajasthan',
    format: 'Unipole Advertising',
    description:
      'Prominent unipole advertising structures overlooking station parking plazas and passenger approaches at Khatipura Terminal.',
    plateVariant: 'unipole',
    defaultImage: SITE_PHOTO_ASSETS.khatipuraUnipole4,
    imagePosition: 'object-[50%_22%]',
    verifiedSiteCount: 3,
  },
  {
    id: 'bhusawal-junction',
    locationName: 'Bhusawal Junction',
    city: 'Bhusawal',
    state: 'Maharashtra',
    format: 'Railway Advertising & Backlit Boards',
    description:
      'High-footfall railway station advertising inventory at Bhusawal Junction across major long-distance train routes.',
    plateVariant: 'station-branding',
    defaultImage: SITE_PHOTO_ASSETS.bhusawalBoard7,
    imagePosition: 'object-[50%_18%]',
    verifiedSiteCount: 4,
  },
  {
    id: 'akola-junction',
    locationName: 'Akola Junction',
    city: 'Akola',
    state: 'Maharashtra',
    format: 'LED Advertising Flanges',
    description:
      'Illuminated circular double-sided LED flanges suspended down main passenger platforms along the Mumbai–Howrah trunk line.',
    plateVariant: 'led-flange',
    defaultImage: SITE_PHOTO_ASSETS.akolaFlange2,
    imagePosition: 'object-[50%_26%]',
    verifiedSiteCount: 4,
  },
  {
    id: 'solapur-station',
    locationName: 'Solapur Railway Station',
    city: 'Solapur',
    state: 'Maharashtra',
    format: 'LED Advertising Flanges',
    description:
      'Illuminated double-sided LED flange placements along key passenger movement zones at Solapur Railway Station.',
    plateVariant: 'led-flange',
  },
];

export interface AdvantageItem {
  id: string;
  index: string;
  title: string;
  description: string;
  iconKey:
    | 'globe'
    | 'award'
    | 'compass'
    | 'train'
    | 'wrench'
    | 'layers'
    | 'sliders';
}

export const WHY_CHOOSE_PZE: AdvantageItem[] = [
  {
    id: 'pan-india',
    index: '01',
    title: 'PAN India Advertising Network',
    description:
      'Coordinated outdoor and railway media footprint spanning Maharashtra, Uttar Pradesh, Rajasthan, and Haryana.',
    iconKey: 'globe',
  },
  {
    id: 'experience',
    index: '02',
    title: '15+ Years of Industry Experience',
    description:
      'Established expertise in outdoor media operations, transit asset management, and regional campaign execution.',
    iconKey: 'award',
  },
  {
    id: 'planning',
    index: '03',
    title: 'Strategic Media Planning',
    description:
      'Audience-aligned site selection across high-footfall railway junctions, expressways, and commercial corridors.',
    iconKey: 'compass',
  },
  {
    id: 'railway-transit',
    index: '04',
    title: 'Railway & Transit Media Expertise',
    description:
      'Specialized focus on railway station branding, LED flanges, train wraps, metro, bus, and airport media.',
    iconKey: 'train',
  },
  {
    id: 'fabrication',
    index: '05',
    title: 'Professional Fabrication & Installation',
    description:
      'Durable steel structures, weatherproof prints, and illuminated LED displays built and mounted to strict standards.',
    iconKey: 'wrench',
  },
  {
    id: 'support',
    index: '06',
    title: 'End-to-End Campaign Support',
    description:
      'Single-window coordination covering planning, structural production, site mounting, and ongoing maintenance.',
    iconKey: 'layers',
  },
  {
    id: 'customized',
    index: '07',
    title: 'Customized Advertising Solutions',
    description:
      'Tailored media mixes structured around brand objectives, regional priorities, and campaign timelines.',
    iconKey: 'sliders',
  },
];

export interface VerifiedClientLogo {
  id: string;
  name: string;
  sector?: string;
  logoUrl: string;
}

export const VERIFIED_CLIENT_LOGOS: VerifiedClientLogo[] = [
  {
    id: 'client-lic-india',
    name: 'LIC of India',
    sector: 'Insurance',
    logoUrl: '/assets/aistudio/image_53c35812.png',
  },
  {
    id: 'client-bank-of-india',
    name: 'Bank of India',
    sector: 'Banking',
    logoUrl: '/assets/aistudio/image_169c377d.png',
  },
  {
    id: 'client-canara-bank',
    name: 'Canara Bank',
    sector: 'Banking',
    logoUrl: '/assets/aistudio/image_12ebb175.png',
  },
  {
    id: 'client-jk-super-cement',
    name: 'JK Super Cement',
    sector: 'Cement & Construction',
    logoUrl: '/assets/aistudio/image_3fff0a8c.png',
  },
  {
    id: 'client-rhl-gold',
    name: 'RHL Gold',
    sector: 'Steel & Construction',
    logoUrl: '/assets/aistudio/image_1a8a08b8.png',
  },
  {
    id: 'client-gla-university',
    name: 'GLA University',
    sector: 'Education',
    logoUrl: '/assets/aistudio/image_b50cce70.png',
  },
  {
    id: 'client-sanskriti-university',
    name: 'Sanskriti University',
    sector: 'Education',
    logoUrl: '/assets/aistudio/image_38e78617.png',
  },
  {
    id: 'client-sharda-university',
    name: 'Sharda University',
    sector: 'Education',
    logoUrl: '/assets/aistudio/image_2dd0270e.png',
  },
  {
    id: 'client-arora-nursing-home',
    name: 'Arora Nursing Home',
    sector: 'Healthcare',
    logoUrl: '/assets/aistudio/image_e7dfc2f7.png',
  },
  {
    id: 'client-kamlanjai-hospital',
    name: 'Kamlanjai Hospital',
    sector: 'Healthcare',
    logoUrl: '/assets/aistudio/image_83b6b9d7.png',
  },
  {
    id: 'client-gopika-resort',
    name: 'Gopika Resort',
    sector: 'Hospitality & Resort',
    logoUrl: '/assets/aistudio/image_1a999725.png',
  },
  {
    id: 'client-vimal-elaichi',
    name: 'Vimal Elaichi',
    sector: 'FMCG',
    logoUrl: '/assets/aistudio/image_e930cd2d.png',
  },
  {
    id: 'client-blueworld-park',
    name: 'Blueworld Park',
    sector: 'Theme Park & Entertainment',
    logoUrl: '/assets/aistudio/image_4f086fc2.png',
  },
  {
    id: 'client-sr-brand',
    name: 'SR',
    sector: 'Brand Collaboration',
    logoUrl: '/assets/aistudio/image_a7882454.png',
  },
];

