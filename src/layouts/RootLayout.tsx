import { lazy, Suspense, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWidgets from '@/components/FloatingWidgets';
import WebVitals from '@/components/WebVitals';
import { getGoogleMapsApiKey, isGoogleMapsReady } from '@/config/env';
import { getStructuredDataGraph } from '@/utils/structuredData';
import { deferThirdParty } from '@/utils/deferThirdParty';

const AreasWeServe = lazy(() => import('@/components/AreasWeServe'));

function loadScript(id: string, src: string, async = true) {
  if (document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = async;
  document.head.appendChild(script);
}

function loadGtm() {
  if (document.getElementById('gtm-script')) return;
  loadScript('gtm-script', 'https://www.googletagmanager.com/gtm.js?id=GTM-MWPXXQJH');
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
}

function loadGoogleMaps(apiKey: string) {
  if (document.getElementById('google-maps') || isGoogleMapsReady()) {
    if (isGoogleMapsReady()) {
      window.dispatchEvent(new Event('gmaps:ready'));
    }
    return;
  }

  const onMapsReady = () => {
    if (isGoogleMapsReady()) {
      window.dispatchEvent(new Event('gmaps:ready'));
    }
  };

  (window as Window & { __gmapsInit?: () => void }).__gmapsInit = onMapsReady;

  loadScript(
    'google-maps',
    `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(apiKey)}&libraries=places&loading=async&callback=__gmapsInit`,
    true,
  );

  let tries = 0;
  const timer = window.setInterval(() => {
    if (isGoogleMapsReady()) {
      onMapsReady();
      window.clearInterval(timer);
    } else if (++tries >= 300) {
      window.clearInterval(timer);
      if (import.meta.env.DEV) {
        console.warn('[Maps] Google Maps script did not load. Check API key restrictions and enabled APIs.');
      }
    }
  }, 100);
}

export default function RootLayout() {
  const googleMapsApiKey = getGoogleMapsApiKey();

  useEffect(() => {
    // Keep GTM + Maps off the critical path (mobile TBT / first paint).
    const cancelGtm = deferThirdParty(loadGtm, { idleTimeoutMs: 5500, fallbackDelayMs: 2500 });

    if (!googleMapsApiKey) {
      if (import.meta.env.DEV) {
        console.warn(
          '[Maps] Missing API key. Set VITE_GOOGLE_MAPS_API_KEY in .env (or NEXT_PUBLIC_GOOGLE_MAPS_API_KEY).',
        );
      }
      return cancelGtm;
    }

    const cancelMaps = deferThirdParty(
      () => loadGoogleMaps(googleMapsApiKey),
      { idleTimeoutMs: 7000, fallbackDelayMs: 3500 },
    );

    return () => {
      cancelGtm();
      cancelMaps();
    };
  }, [googleMapsApiKey]);

  return (
    <>
      <noscript>
        <iframe
          src="https://www.googletagmanager.com/ns.html?id=GTM-MWPXXQJH"
          height="0"
          width="0"
          style={{ display: 'none', visibility: 'hidden' }}
          title="gtm"
        />
      </noscript>
      {getStructuredDataGraph().map((schema) => (
        <script
          key={schema['@id'] as string}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Header />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Suspense fallback={null}>
        <AreasWeServe />
      </Suspense>
      <Footer />
      <FloatingWidgets />
      <WebVitals />
    </>
  );
}
