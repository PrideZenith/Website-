/// <reference types="google.maps" />
import React, { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { PZE_CONTACT } from '../data/pzeData';

const GOOGLE_MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';
const OFFICE_QUERY =
  'Krishna Funland, Allhepur, Vrindavan, Mathura, Uttar Pradesh 281121, India';
const GOOGLE_MAPS_EXTERNAL_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  OFFICE_QUERY
)}`;

function getSafeMapsHref(candidate?: string): string {
  if (!candidate) return GOOGLE_MAPS_EXTERNAL_URL;
  try {
    const parsed = new URL(candidate);
    const host = parsed.hostname.toLowerCase();
    const isGoogleHost =
      host === 'google.com' ||
      host.endsWith('.google.com') ||
      host === 'maps.app.goo.gl';
    if (parsed.protocol === 'https:' && isGoogleHost) {
      return parsed.toString();
    }
  } catch {
    // Fall back to static Google Maps search URL
  }
  return GOOGLE_MAPS_EXTERNAL_URL;
}

interface ResolvedOfficePlace {
  name: string;
  address: string;
  location: google.maps.LatLngLiteral;
  mapsUri?: string;
}

const OfficeMapFallback: React.FC<{ note?: string }> = ({ note }) => (
  <div className="h-[340px] sm:h-[380px] w-full rounded-xl border border-slate-200 bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#EA580C] mb-4">
      <MapPin className="h-6 w-6" />
    </div>
    <h4 className="font-display text-lg font-bold text-[#0B1D3A]">
      Pride Zenith Enterprises — Head Office
    </h4>
    <p className="text-sm text-slate-600 max-w-md mt-2 leading-relaxed">
      {PZE_CONTACT.address}
    </p>
    {note && <p className="text-xs text-slate-500 mt-2">{note}</p>}
    <a
      href={GOOGLE_MAPS_EXTERNAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1D3A] hover:bg-[#17376B] text-white text-sm font-semibold transition-colors"
    >
      Open in Google Maps
      <ExternalLink className="h-4 w-4" />
    </a>
  </div>
);

const OfficeMapInner: React.FC = () => {
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [officePlace, setOfficePlace] = useState<ResolvedOfficePlace | null>(null);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (
      loadingStatus === APILoadingStatus.FAILED ||
      loadingStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [loadingStatus]);

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === OFFICE_QUERY) return;
    lastFetchedKeyRef.current = OFFICE_QUERY;

    let cancelled = false;

    const resolveOffice = async () => {
      try {
        const { places } = await placesLib.Place.searchByText({
          textQuery: OFFICE_QUERY,
          fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
          language: 'en-IN',
          region: 'in',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const first = places?.[0];
        if (first?.location) {
          setOfficePlace({
            name: first.displayName ?? PZE_CONTACT.companyName,
            address: first.formattedAddress ?? PZE_CONTACT.address,
            location: first.location.toJSON(),
            mapsUri: first.googleMapsURI ?? undefined,
          });
        } else {
          // Broaden query once to Vrindavan, Mathura 281121 if street landmark isn't indexed
          const fallbackRes = await placesLib.Place.searchByText({
            textQuery: 'Vrindavan, Mathura, Uttar Pradesh 281121, India',
            fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            language: 'en-IN',
            region: 'in',
            maxResultCount: 1,
          });
          if (cancelled) return;
          const cityMatch = fallbackRes.places?.[0];
          if (cityMatch?.location) {
            setOfficePlace({
              name: `${PZE_CONTACT.companyName} (Head Office)`,
              address: PZE_CONTACT.address,
              location: cityMatch.location.toJSON(),
              mapsUri: GOOGLE_MAPS_EXTERNAL_URL,
            });
          } else {
            setLookupError('Unable to resolve office coordinates on map.');
          }
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Interactive map view is temporarily unavailable.');
      }
    };

    void resolveOffice();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE ||
    lookupError
  ) {
    return <OfficeMapFallback note={lookupError ?? undefined} />;
  }

  if (!officePlace) {
    return (
      <div className="h-[340px] sm:h-[380px] w-full rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center">
        <p className="text-sm font-medium text-slate-500">
          Loading Vrindavan Head Office map…
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[340px] sm:h-[380px] w-full rounded-xl overflow-hidden border border-slate-200">
      <GoogleMap
        defaultCenter={officePlace.location}
        defaultZoom={14}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={officePlace.location}
          title={PZE_CONTACT.companyName}
          onClick={() => setInfoOpen(true)}
        >
          <Pin background="#EA580C" borderColor="#0B1D3A" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={260}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-slate-900">
              <p className="font-display font-bold text-sm text-[#0B1D3A]">
                {PZE_CONTACT.companyName}
              </p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                {PZE_CONTACT.address}
              </p>
              <a
                href={getSafeMapsHref(officePlace.mapsUri)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline mt-2"
              >
                View Directions
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
};

export const VrindavanGoogleMap: React.FC = () => {
  if (!GOOGLE_MAPS_API_KEY) {
    return <OfficeMapFallback />;
  }

  return (
    <APIProvider
      apiKey={GOOGLE_MAPS_API_KEY}
      libraries={['marker', 'places']}
      language="en"
      region="IN"
    >
      <OfficeMapInner />
    </APIProvider>
  );
};
