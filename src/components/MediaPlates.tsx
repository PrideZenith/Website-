import React, { useState } from 'react';
import {
  Building2,
  Bus,
  Compass,
  Lightbulb,
  Monitor,
  Plane,
  Signpost,
  TrainFront,
} from 'lucide-react';
import { ServicePlateVariant } from '../data/pzeData';

interface MediaImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  plateVariant?: ServicePlateVariant;
}

export const MediaImage: React.FC<MediaImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  plateVariant = 'railway',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <ArchitecturalMediaPlate variant={plateVariant} title={fallbackTitle} className={className} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};

interface ArchitecturalMediaPlateProps {
  variant: ServicePlateVariant;
  title: string;
  subtitle?: string;
  className?: string;
}

const PLATE_CONFIG: Record<
  ServicePlateVariant,
  {
    bgGradient: string;
    accentColor: string;
    Icon: React.ComponentType<{ className?: string }>;
    label: string;
  }
> = {
  railway: {
    bgGradient: 'from-[#0B1D3A] via-[#132E59] to-[#1D4ED8]',
    accentColor: '#EA580C',
    Icon: TrainFront,
    label: 'Railway Junction Inventory',
  },
  'led-flange': {
    bgGradient: 'from-[#08162C] via-[#112A52] to-[#1E3A8A]',
    accentColor: '#F97316',
    Icon: Lightbulb,
    label: 'Illuminated LED Flange Format',
  },
  'station-branding': {
    bgGradient: 'from-[#0F2447] via-[#17376B] to-[#1E40AF]',
    accentColor: '#EA580C',
    Icon: Building2,
    label: 'Full Station Environment',
  },
  'train-wrap': {
    bgGradient: 'from-[#0B1D3A] via-[#163464] to-[#2563EB]',
    accentColor: '#F97316',
    Icon: TrainFront,
    label: 'Exterior & Interior Coach Wrap',
  },
  bus: {
    bgGradient: 'from-[#0C2142] via-[#15366B] to-[#1D4ED8]',
    accentColor: '#EA580C',
    Icon: Bus,
    label: 'Urban & Intercity Bus Fleet',
  },
  metro: {
    bgGradient: 'from-[#0A1A36] via-[#14305E] to-[#1E40AF]',
    accentColor: '#F97316',
    Icon: TrainFront,
    label: 'Rapid Urban Metro Network',
  },
  airport: {
    bgGradient: 'from-[#0B1D3A] via-[#173463] to-[#2563EB]',
    accentColor: '#EA580C',
    Icon: Plane,
    label: 'Terminal & Concourse Media',
  },
  unipole: {
    bgGradient: 'from-[#0E2244] via-[#1A3B73] to-[#1D4ED8]',
    accentColor: '#F97316',
    Icon: Signpost,
    label: 'Elevated Unipole Structure',
  },
  hoarding: {
    bgGradient: 'from-[#0B1D3A] via-[#142F5C] to-[#1E3A8A]',
    accentColor: '#EA580C',
    Icon: Monitor,
    label: 'Large-Format City Hoarding',
  },
  'glow-sign': {
    bgGradient: 'from-[#091830] via-[#132E5B] to-[#1E40AF]',
    accentColor: '#F97316',
    Icon: Lightbulb,
    label: 'Backlit Glow Sign Fascia',
  },
  highway: {
    bgGradient: 'from-[#0B1D3A] via-[#17386E] to-[#1D4ED8]',
    accentColor: '#EA580C',
    Icon: Signpost,
    label: 'Expressway & Highway Corridor',
  },
  planning: {
    bgGradient: 'from-[#0D2140] via-[#163669] to-[#1E40AF]',
    accentColor: '#F97316',
    Icon: Compass,
    label: 'Turnkey Campaign Governance',
  },
};

export const ArchitecturalMediaPlate: React.FC<ArchitecturalMediaPlateProps> = ({
  variant,
  title,
  subtitle,
  className = '',
}) => {
  const { bgGradient, accentColor, Icon, label } = PLATE_CONFIG[variant];

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${bgGradient} text-white select-none ${className}`}
    >
      {/* Subtle architectural perspective grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-15"
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={`grid-${variant}`} width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill={`url(#grid-${variant})`} />
        <line x1="0" y1="280" x2="640" y2="190" stroke={accentColor} strokeWidth="1.5" opacity="0.6" />
        <rect x="380" y="68" width="200" height="106" rx="4" fill="none" stroke="white" strokeWidth="1.5" opacity="0.5" />
        <line x1="480" y1="174" x2="480" y2="360" stroke="white" strokeWidth="2.5" opacity="0.4" />
      </svg>

      <div className="relative z-10 h-full flex flex-col justify-between p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs font-medium tracking-wide text-blue-100/90">
            {subtitle ?? label}
          </span>
          <span
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 border border-white/15"
            aria-hidden="true"
          >
            <Icon className="h-4 w-4 text-orange-400" />
          </span>
        </div>

        <div className="max-w-sm">
          <div className="h-0.5 w-8 bg-orange-500 mb-3" />
          <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-white">
            {title}
          </p>
        </div>
      </div>
    </div>
  );
};
