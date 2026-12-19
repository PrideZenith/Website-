import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Expand, MapPin, MessageCircle } from 'lucide-react';
import {
  buildLocationWhatsAppUrl,
  NETWORK_CITIES,
  NETWORK_STATES,
  NetworkCity,
  NetworkState,
} from '../data/pzeData';

interface IndiaNetworkMapProps {
  onSelectLocationForQuote: (locationName: string) => void;
  onInspectCityPhoto?: (city: NetworkCity, photoIndex: number) => void;
}

const STATE_SHAPES: Record<
  NetworkState['id'],
  { d: string; labelX: number; labelY: number }
> = {
  haryana: {
    d: 'M 276 196 L 312 192 L 326 226 L 308 244 L 274 234 L 268 210 Z',
    labelX: 294,
    labelY: 208,
  },
  rajasthan: {
    d: 'M 178 232 L 266 214 L 298 250 L 306 286 L 288 326 L 222 332 L 166 294 Z',
    labelX: 224,
    labelY: 280,
  },
  'uttar-pradesh': {
    d: 'M 314 196 L 378 190 L 456 238 L 482 288 L 434 316 L 370 304 L 326 298 L 310 256 Z',
    labelX: 400,
    labelY: 256,
  },
  maharashtra: {
    d: 'M 192 440 L 298 424 L 414 432 L 424 476 L 352 508 L 316 566 L 244 584 L 194 532 Z',
    labelX: 294,
    labelY: 500,
  },
};

export const IndiaNetworkMap: React.FC<IndiaNetworkMapProps> = ({
  onSelectLocationForQuote,
  onInspectCityPhoto,
}) => {
  const [selectedStateId, setSelectedStateId] = useState<NetworkState['id'] | 'all'>('all');
  const [selectedCity, setSelectedCity] = useState<NetworkCity>(
    NETWORK_CITIES.find((c) => c.id === 'mathura') ?? NETWORK_CITIES[0]
  );

  const visibleCities = useMemo(() => {
    if (selectedStateId === 'all') return NETWORK_CITIES;
    return NETWORK_CITIES.filter((c) => c.stateId === selectedStateId);
  }, [selectedStateId]);

  const handleStateClick = (stateId: NetworkState['id'] | 'all') => {
    setSelectedStateId(stateId);
    if (stateId !== 'all') {
      const firstInState = NETWORK_CITIES.find((c) => c.stateId === stateId);
      if (firstInState) setSelectedCity(firstInState);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Interactive Architectural India Map */}
      <div className="lg:col-span-7 bg-[#0B1D3A] rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-blue-200">
              Interactive Presence Map · 4 States · 13 Key Markets
            </p>
            <h3 className="font-display text-xl font-semibold text-white mt-1">
              Click a State or City Marker
            </h3>
          </div>

          <div className="flex flex-wrap gap-1.5 bg-white/10 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => handleStateClick('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedStateId === 'all'
                  ? 'bg-[#EA580C] text-white'
                  : 'text-blue-100 hover:bg-white/10'
              }`}
            >
              All States
            </button>
            {NETWORK_STATES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => handleStateClick(st.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedStateId === st.id
                    ? 'bg-[#EA580C] text-white'
                    : 'text-blue-100 hover:bg-white/10'
                }`}
              >
                {st.code}
              </button>
            ))}
          </div>
        </div>

        <div className="relative flex-1 flex items-center justify-center my-2">
          <svg
            viewBox="120 40 520 670"
            className="w-full max-h-[470px] h-auto"
            role="img"
            aria-label="Interactive map of Pride Zenith Enterprises media network across Maharashtra, Uttar Pradesh, Rajasthan, and Haryana"
          >
            {/* Subtle Latitude/Longitude Reference Grid */}
            <g stroke="rgba(255,255,255,0.06)" strokeWidth="1">
              <line x1="140" y1="160" x2="620" y2="160" />
              <line x1="140" y1="280" x2="620" y2="280" />
              <line x1="140" y1="400" x2="620" y2="400" />
              <line x1="140" y1="520" x2="620" y2="520" />
              <line x1="250" y1="60" x2="250" y2="680" />
              <line x1="380" y1="60" x2="380" y2="680" />
              <line x1="510" y1="60" x2="510" y2="680" />
            </g>

            {/* India Mainland Architectural Silhouette */}
            <path
              d="M 294 64 L 348 80 L 368 122 L 348 164 L 382 186 L 456 232 L 520 248 L 570 226 L 614 252 L 592 308 L 548 318 L 526 356 L 486 384 L 444 424 L 418 486 L 372 548 L 344 614 L 310 678 L 284 674 L 254 610 L 214 552 L 194 484 L 182 430 L 146 392 L 136 346 L 178 326 L 160 282 L 184 232 L 244 202 L 266 154 L 274 102 Z"
              fill="#11294E"
              stroke="rgba(147, 197, 253, 0.35)"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Highlighted Active States */}
            {NETWORK_STATES.map((state) => {
              const shape = STATE_SHAPES[state.id];
              const isActive =
                selectedStateId === state.id || selectedCity.stateId === state.id;

              return (
                <g
                  key={state.id}
                  onClick={() => handleStateClick(state.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Explore ${state.name}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleStateClick(state.id);
                    }
                  }}
                >
                  <path
                    d={shape.d}
                    fill={isActive ? '#1D4ED8' : '#17376B'}
                    fillOpacity={isActive ? 0.9 : 0.65}
                    stroke={isActive ? '#F97316' : '#60A5FA'}
                    strokeWidth={isActive ? 2.2 : 1.2}
                    strokeLinejoin="round"
                    className="transition-colors duration-200 hover:fill-[#1D4ED8]"
                  />
                  <text
                    x={shape.labelX}
                    y={shape.labelY}
                    textAnchor="middle"
                    className="pointer-events-none select-none fill-blue-100/80 text-[10px] font-semibold tracking-wider uppercase"
                  >
                    {state.code}
                  </text>
                </g>
              );
            })}

            {/* Connection Corridors from Head Office Region (Mathura) */}
            <g stroke="rgba(249, 115, 22, 0.35)" strokeWidth="1" strokeDasharray="4 4">
              {visibleCities.map((city) => (
                <line
                  key={`line-${city.id}`}
                  x1={332}
                  y1={262}
                  x2={city.mapX}
                  y2={city.mapY}
                />
              ))}
            </g>

            {/* City Markers */}
            {NETWORK_CITIES.map((city) => {
              const isSelected = selectedCity.id === city.id;
              const isDimmed =
                selectedStateId !== 'all' && city.stateId !== selectedStateId;

              return (
                <g
                  key={city.id}
                  onClick={() => {
                    setSelectedCity(city);
                    if (selectedStateId !== 'all' && selectedStateId !== city.stateId) {
                      setSelectedStateId(city.stateId);
                    }
                  }}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${city.name}, ${city.stateName}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCity(city);
                    }
                  }}
                  opacity={isDimmed ? 0.35 : 1}
                >
                  {isSelected && (
                    <circle
                      cx={city.mapX}
                      cy={city.mapY}
                      r={14}
                      fill="rgba(234, 88, 12, 0.25)"
                      stroke="#F97316"
                      strokeWidth="1.5"
                    />
                  )}
                  <circle
                    cx={city.mapX}
                    cy={city.mapY}
                    r={isSelected ? 6.5 : 5}
                    fill={isSelected ? '#EA580C' : '#FFFFFF'}
                    stroke="#0B1D3A"
                    strokeWidth="2"
                  />
                  <text
                    x={
                      city.mapX +
                      (city.id === 'agra'
                        ? 10
                        : city.id === 'manmad' || city.id === 'kanpur'
                        ? -10
                        : 9)
                    }
                    y={
                      city.mapY +
                      (city.id === 'agra'
                        ? 11
                        : city.id === 'mathura'
                        ? -9
                        : city.id === 'kanpur'
                        ? 13
                        : city.id === 'lucknow'
                        ? -4
                        : 4)
                    }
                    textAnchor={
                      city.id === 'manmad' || city.id === 'kanpur' ? 'end' : 'start'
                    }
                    className={`pointer-events-none select-none text-[10.5px] font-medium ${
                      isSelected ? 'fill-orange-300 font-semibold' : 'fill-slate-200'
                    }`}
                  >
                    {city.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-blue-200/90">
          <span>Active Coverage: Maharashtra · Uttar Pradesh · Rajasthan · Haryana</span>
          <span className="tabular-nums font-medium text-white">13 Verified Markets</span>
        </div>
      </div>

      {/* State & City Explorer Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-6">
        {/* Selected City Spotlight */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#1D4ED8]">
                {selectedCity.stateName} · Active Media Market
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D3A] mt-1">
                {selectedCity.name}
              </h3>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#EA580C] shrink-0">
              <MapPin className="h-5 w-5" />
            </span>
          </div>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-4">
            {selectedCity.highlight}
          </p>

          <div className="mt-5 pt-5 border-t border-slate-200">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5">
              Available Media Opportunities
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-sm font-medium text-[#0B1D3A]">
              {selectedCity.formats.map((format, idx) => (
                <React.Fragment key={format}>
                  <span>{format}</span>
                  {idx < selectedCity.formats.length - 1 && (
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {selectedCity.sitePhotos && selectedCity.sitePhotos.length > 0 && (
            <div className="mt-5 pt-5 border-t border-slate-200">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  Actual Site Captures ({selectedCity.sitePhotos.length})
                </p>
                <span className="text-[11px] font-medium text-[#1D4ED8]">
                  Click photo to enlarge
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {selectedCity.sitePhotos.map((photo, idx) => (
                  <button
                    key={photo.imageUrl}
                    type="button"
                    onClick={() => onInspectCityPhoto?.(selectedCity, idx)}
                    className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                    title={photo.title}
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      className={`w-full h-full object-cover ${
                        photo.imagePosition ?? 'object-center'
                      } transition-transform duration-200 group-hover:scale-105`}
                    />
                    <span className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                      <Expand className="h-4 w-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={buildLocationWhatsAppUrl(
                `${selectedCity.name}, ${selectedCity.stateName}`,
                selectedCity.formats.join(', ')
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp for {selectedCity.name}
            </a>
            <button
              type="button"
              onClick={() => onSelectLocationForQuote(selectedCity.name)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:border-[#1D4ED8] hover:text-[#1D4ED8] text-[#0B1D3A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request Media Plan
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* State-by-State Directory */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h4 className="font-display text-base font-semibold text-[#0B1D3A]">
              PAN India Location Directory
            </h4>
            {selectedStateId !== 'all' && (
              <button
                type="button"
                onClick={() => setSelectedStateId('all')}
                className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
              >
                Show All States
              </button>
            )}
          </div>

          <div className="space-y-4">
            {NETWORK_STATES.map((state) => {
              const cities = NETWORK_CITIES.filter((c) => c.stateId === state.id);
              const isStateFiltered =
                selectedStateId === 'all' || selectedStateId === state.id;

              return (
                <div
                  key={state.id}
                  className={`pb-3.5 border-b border-slate-100 last:border-b-0 last:pb-0 transition-opacity ${
                    isStateFiltered ? 'opacity-100' : 'opacity-45'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleStateClick(state.id)}
                    className="flex items-center justify-between w-full text-left mb-2 cursor-pointer group"
                  >
                    <span className="font-display text-sm font-bold text-[#0B1D3A] group-hover:text-[#1D4ED8] transition-colors">
                      {state.name}
                    </span>
                    <span className="text-xs text-slate-500 tabular-nums">
                      {cities.length} {cities.length === 1 ? 'Location' : 'Locations'}
                    </span>
                  </button>

                  <div className="flex flex-wrap gap-1.5">
                    {cities.map((city) => {
                      const active = selectedCity.id === city.id;
                      return (
                        <button
                          key={city.id}
                          type="button"
                          onClick={() => setSelectedCity(city)}
                          className={`px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#0B1D3A] text-white border-[#0B1D3A]'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#1D4ED8] hover:text-[#1D4ED8]'
                          }`}
                        >
                          {city.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
