import { Link } from 'react-router-dom';
import { lazy, Suspense, type ReactNode } from 'react';
import PageMeta from '@/components/PageMeta';
import Breadcrumb from '@/components/Breadcrumb';
import AreaPageFAQ from '@/components/AreaPageFAQ';
import CallbackLeadForm from '@/components/CallbackLeadForm';
import HomeQuoteForm from '@/components/HomeQuoteForm';
import HomeBookingHero from '@/components/HomeBookingHero';
import HomeDeepCleaningBanner from '@/components/HomeDeepCleaningBanner';
import AppImage from '@/components/AppImage';
import { BUSINESS, whatsAppUrl } from '@/config/business';
import {
  AREA_PAGE_SERVICES,
  getAreaBySlug,
  getAreaCanonical,
  getAreaFaqItems,
  getAreaLocalBusinessSchema,
  getAreaMetaDescription,
  getAreaPageTitle,
  getAreaPath,
  type ServiceArea,
} from '@/config/areasWeServe';
import { getAreaRichContent } from '@/config/areaPageContent';

type AreaPageTemplateProps = {
  area: ServiceArea;
  /** Load rich content from a slug other than `area.slug` (e.g. monsoon landing on Pune). */
  contentSlug?: string;
  /** Override canonical path when the page URL differs from `/pest-control-{slug}/`. */
  canonicalPath?: string;
};

const HelpBookingCallbackModal = lazy(() => import('@/components/HelpBookingCallbackModal'));

const DEFAULT_HERO = '/images/heroimage.webp';

/* ---------- Small inline icons (no external icon dependency) ---------- */
function Icon({ path, className = 'w-6 h-6' }: { path: ReactNode; className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" aria-hidden="true">
      {path}
    </svg>
  );
}

/* ---------- Service → real photo + link mapping ---------- */
type ServiceCard = { label: string; image: string; href: string; blurb: string };

function getServiceCard(label: string): ServiceCard {
  const l = label.toLowerCase();
  if (l.includes('cockroach'))
    return { label, image: '/images/cockroaches.webp', href: '/services/cockroach-pest-control/', blurb: 'Odourless gel treatment, 365-day warranty.' };
  if (l.includes('mosquito'))
    return { label, image: '/images/mosquitoes.webp', href: '/services/mosquito-pest-control/', blurb: 'Fogging & larvicide to cut dengue risk.' };
  if (l.includes('termite'))
    return { label, image: '/images/termites.webp', href: '/services/termite-pest-control/', blurb: 'Anti-termite barrier, up to 5-yr warranty.' };
  if (l.includes('rodent') || l.includes('rat'))
    return { label, image: '/images/rodents.webp', href: '/services/rodent-pest-control/', blurb: 'Trapping & entry-point sealing.' };
  if (l.includes('wood borer'))
    return { label, image: '/images/wood-borer.webp', href: '/services/wood-borer-control/', blurb: 'Protect furniture from powder-post beetles.' };
  if (l.includes('bed bug'))
    return { label, image: '/images/bed-bug.webp', href: '/services/bed-bug-pest-control/', blurb: 'Thorough bed bug treatment & follow-up.' };
  if (l.includes('fly'))
    return { label, image: '/images/house-fly.webp', href: '/services/', blurb: 'Fly control for kitchens & eateries.' };
  if (l.includes('ant'))
    return { label, image: '/images/ants.webp', href: '/services/cockroach-pest-control/', blurb: 'Targeted ant gel & barrier treatment.' };
  if (l.includes('preventive') || l.includes('protection plan') || l.includes('amc') || l.includes('annual'))
    return { label, image: '/images/preventive-protection-plans.webp', href: '/services/', blurb: 'Quarterly and annual packages to stay pest-free.' };
  if (l.includes('general') || l.includes('management'))
    return { label, image: '/images/general-pest-management.webp', href: '/services/', blurb: 'Customised plans to tackle multiple pests at once.' };
  if (l.includes('commercial') || l.includes('office') || l.includes('warehouse'))
    return { label, image: '/images/pest-control-technician-hero.webp', href: '/services/', blurb: 'Hygiene-focused treatment for offices & businesses.' };
  if (l.includes('herbal'))
    return { label, image: '/images/house-fly.webp', href: '/services/', blurb: 'Child- and pet-friendly herbal treatment options.' };
  if (l.includes('residential') || l.includes('home'))
    return { label, image: '/images/residential-pest-control.webp', href: '/services/', blurb: 'Safe, warranty-backed pest management for homes.' };
  return { label, image: '/images/sliderpest.webp', href: '/services/', blurb: 'Safe, warranty-backed pest management.' };
}

/* ---------- Static content blocks ---------- */
const WHY_CHOOSE: { title: string; desc: string; icon: ReactNode }[] = [
  {
    title: 'Same-Day Service',
    desc: 'Book before noon and our local team reaches you the same day.',
    icon: <Icon path={<path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />} />,
  },
  {
    title: 'CIB&RC-Approved Products',
    desc: 'Government-approved, low-odour treatments safe for kids & pets.',
    icon: <Icon path={<path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 4v5c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V7l7-4z" />} />,
  },
  {
    title: 'Written Warranty',
    desc: 'Every treatment is backed by a written service warranty.',
    icon: <Icon path={<path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z" />} />,
  },
  {
    title: 'Licensed Technicians',
    desc: 'Trained, background-verified, uniformed pest control experts.',
    icon: <Icon path={<path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />} />,
  },
  {
    title: 'Transparent Pricing',
    desc: 'Upfront, all-inclusive quotes with zero hidden charges.',
    icon: <Icon path={<path strokeLinecap="round" strokeLinejoin="round" d="M9 8h6M9 12h6m-6 4h3m-7 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />} />,
  },
  {
    title: '24/7 Emergency Support',
    desc: "Urgent pest problem? We're available round the clock.",
    icon: <Icon path={<path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.5a1 1 0 011 .76l1 4a1 1 0 01-.5 1.1L8 10a11 11 0 006 6l1.14-2a1 1 0 011.1-.5l4 1a1 1 0 01.76 1V19a2 2 0 01-2 2A16 16 0 013 5z" />} />,
  },
];

const PROCESS: { step: string; title: string; desc: string }[] = [
  { step: '1', title: 'Inspect', desc: 'We inspect your property and pinpoint the source of the infestation.' },
  { step: '2', title: 'Treat', desc: 'Targeted, safe treatment using professional-grade, approved products.' },
  { step: '3', title: 'Protect', desc: 'Entry points sealed and preventive barriers applied around your space.' },
  { step: '4', title: 'Follow-Up', desc: 'We check back and re-treat free under warranty if pests return.' },
];

export default function AreaPageTemplate({ area, contentSlug, canonicalPath }: AreaPageTemplateProps) {
  const richContent = getAreaRichContent(contentSlug ?? area.slug);
  const faqItems = richContent?.faq ?? getAreaFaqItems(area.name);
  const nearbyAreas = area.nearbySlugs
    .map((slug) => getAreaBySlug(slug))
    .filter((a): a is ServiceArea => Boolean(a));

  const localBusinessSchema = getAreaLocalBusinessSchema(area);
  const areaPath = getAreaPath(area.slug);

  const heroImage = richContent?.heroImage ?? DEFAULT_HERO;
  const heroTitle = richContent?.heroTitle ?? `Pest Control Services in ${area.name}`;
  const displayName = richContent?.breadcrumbLabel ?? area.name;
  const faqLabel = richContent?.faqAreaLabel ?? area.name;

  const serviceCards = (richContent?.servicesOffered ?? AREA_PAGE_SERVICES.map((s) => s.label)).map((label) => {
    const service = getServiceCard(label);
    return {
      ...service,
      blurb: richContent?.serviceDescriptions?.[label] ?? service.blurb,
    };
  });

  const whyItems = richContent?.whyItems
    ? richContent.whyItems.map((item) => ({
        title: item.title,
        desc: item.description,
        icon: (
          <Icon
            path={
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            }
          />
        ),
      }))
    : WHY_CHOOSE;

  const processSteps = richContent?.processSteps
    ? richContent.processSteps.map((step) => ({
        step: step.step,
        title: step.title,
        desc: step.description,
      }))
    : PROCESS;

  // Lonavala has a dedicated Ads landing at /pest-control-in-lonavala/ — avoid duplicate indexing.
  const lonavalaLandingCanonical = 'https://www.pestcontrol99.com/pest-control-in-lonavala/';
  const isLonavalaAreaPage = area.slug === 'lonavala';
  const pageCanonical = canonicalPath
    ? `https://www.pestcontrol99.com${canonicalPath}`
    : isLonavalaAreaPage
      ? lonavalaLandingCanonical
      : getAreaCanonical(area.slug);

  /** Main Pune ads landing uses the same live booking form as the homepage. */
  const useHomeBookingForm = area.slug === 'pune' && !contentSlug;
  const quoteHref = useHomeBookingForm ? '#get-quote' : '#free-quote';
  const puneTrustItems = (richContent?.heroBullets ?? []).map((text) => ({
    icon: '✓',
    text,
  }));

  return (
    <div className="bg-white">
      <PageMeta
        title={richContent?.pageTitle ?? getAreaPageTitle(area.name)}
        description={richContent?.metaDescription ?? getAreaMetaDescription(area.name)}
        keywords={richContent?.keywords}
        canonical={pageCanonical}
        ogUrl={pageCanonical}
        ogImage={`https://www.pestcontrol99.com${heroImage}`}
        noindex={!richContent || isLonavalaAreaPage}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />

      <Breadcrumb
        items={[
          { label: 'Areas We Serve', href: '/#areas-we-serve' },
          { label: displayName },
        ]}
      />

      {useHomeBookingForm ? (
        <HomeBookingHero
          headingId="area-callback-heading"
          eyebrow={richContent?.heroBadge ?? `Local Pest Control Team for ${area.name}`}
          title={heroTitle}
          lead={richContent?.heroSubtitle}
          trustItems={puneTrustItems.length ? puneTrustItems : undefined}
          whatsAppMessage="Hi Pest Control 99, I want to book pest control in Pune."
          form={
            <HomeQuoteForm
              formTitle="Book Your Service"
              leadSource={`Pune Area Page | ${areaPath} | Home Booking`}
              defaultCity="Pune"
              defaultState="Maharashtra"
              thankYouPath="/thank-you/?ads=pune"
            />
          }
          afterForm={<HomeDeepCleaningBanner />}
        />
      ) : (
        <section className="area-callback-hero" aria-labelledby="area-callback-heading">
          <div className={`area-callback-hero-inner${richContent?.showHeroCopy ? ' area-callback-hero-inner--with-copy' : ''}`}>
            {!richContent?.showHeroCopy ? (
              <h1 id="area-callback-heading" className="sr-only">
                {heroTitle}
              </h1>
            ) : null}
            <CallbackLeadForm
              formId="free-quote"
              defaultCity={area.name}
              leadSource={`Area Page | ${areaPath} | Callback`}
              pageLabel={`${area.name} area page`}
              adsConversionSource={area.slug === 'pune' ? 'pune' : undefined}
            />
            {richContent?.showHeroCopy ? (
              <div className="area-callback-hero-copy">
                {richContent.heroBadge ? (
                  <p className="area-callback-hero-eyebrow">{richContent.heroBadge}</p>
                ) : null}
                <h1 id="area-callback-heading" className="area-callback-hero-title">
                  {heroTitle}
                </h1>
                <p className="area-callback-hero-lead">{richContent.heroSubtitle}</p>
                {richContent.heroBullets?.length ? (
                  <ul className="area-callback-hero-ticks">
                    {richContent.heroBullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </div>
        </section>
      )}

      {useHomeBookingForm ? (
        <Suspense fallback={null}>
          <HelpBookingCallbackModal
            delayMs={5000}
            storageKey="pc99_help_callback_shown_pune"
            city="Pune"
            pageLabel="Pune page"
            leadSource={`Pune Area Page | ${areaPath} | Callback Popup`}
            trackAdsConversion
          />
        </Suspense>
      ) : null}

      {/* ===================== INTRO ===================== */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
            {richContent?.introHeading ?? `Trusted Pest Control in ${area.name}`}
          </h2>
          <div className="space-y-5 text-gray-700 text-base sm:text-lg leading-relaxed">
            {richContent ? (
              richContent.introParagraphs.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)
            ) : (
              <>
                <p>
                  Looking for reliable pest control in {area.name}? Pest Control 99 provides same-day cockroach,
                  termite, mosquito, rodent and wood borer treatment across {area.zone} and the wider
                  Mumbai metropolitan region. Our licensed technicians use CIB&amp;RC-approved, family-safe products
                  backed by a written warranty and fully transparent pricing.
                </p>
                <p>
                  Whether it&apos;s a recurring cockroach problem in the kitchen, termites damaging your woodwork, or
                  mosquitoes making evenings unbearable, our {area.name} team inspects the source, treats it at the
                  root, and follows up to make sure the pests stay gone.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section className="py-12 sm:py-16 bg-gray-50" aria-labelledby="area-services-heading">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 id="area-services-heading" className="text-2xl sm:text-3xl font-bold text-gray-900">
              {richContent?.servicesHeading ?? `Pest Control Services in ${area.name}`}
            </h2>
            <p className="mt-3 text-gray-600">
              {richContent?.servicesSubheading ??
                'Complete protection for homes, offices and commercial spaces — all backed by warranty.'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {serviceCards.map((service) => (
              <Link
                key={service.label}
                to={service.href}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-300 hover:-translate-y-1 transition-all"
              >
                <div className="relative h-44 overflow-hidden bg-slate-900">
                  <AppImage
                    src={service.image}
                    alt={`${service.label} in ${area.name} — Pest Control 99`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent pointer-events-none" />
                  <h3 className="absolute bottom-3 left-4 right-4 text-white text-lg font-bold drop-shadow">
                    {service.label}
                  </h3>
                </div>
                <div className="p-5">
                  <p className="text-sm text-gray-600 leading-relaxed">{service.blurb}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-green-700 font-semibold text-sm group-hover:gap-2 transition-all">
                    Learn more →
                  </span>
                </div>
              </Link>
            ))}
          </div>
          {richContent?.servicesCtaLabel ? (
            <div className="mt-10 text-center">
              <a
                href={
                  useHomeBookingForm
                    ? quoteHref
                    : (richContent.servicesCtaHref ?? '#free-quote')
                }
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3.5 rounded-full font-semibold shadow-lg shadow-green-600/20 transition-colors"
              >
                {richContent.servicesCtaLabel}
              </a>
            </div>
          ) : null}
        </div>
      </section>

      {/* ===================== AREA ZONES (ads landings) ===================== */}
      {richContent?.areaZones?.length ? (
        <section className="py-12 sm:py-16" aria-labelledby="area-zones-heading">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 id="area-zones-heading" className="text-2xl sm:text-3xl font-bold text-gray-900">
                {richContent.areaZonesHeading ?? `Pest Control Across ${area.name}`}
              </h2>
              {richContent.areaZonesIntro ? (
                <p className="mt-3 text-gray-600 leading-relaxed">{richContent.areaZonesIntro}</p>
              ) : null}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {richContent.areaZones.map((group) => (
                <div key={group.zone} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{group.zone}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {group.localities.map((locality) => (
                      <li
                        key={locality}
                        className="inline-flex rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm font-medium text-gray-700"
                      >
                        {locality}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {richContent.areaZonesNote ? (
              <p className="mt-8 text-center text-sm text-gray-600 max-w-2xl mx-auto">{richContent.areaZonesNote}</p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ===================== PROPERTY TYPES ===================== */}
      {richContent?.propertyTypes?.length ? (
        <section className="py-12 sm:py-16 bg-gray-50" aria-labelledby="area-property-heading">
          <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h2 id="area-property-heading" className="text-2xl sm:text-3xl font-bold text-gray-900">
                {richContent.propertyTypesHeading ?? `Pest Control for Homes, Societies and Businesses`}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {richContent.propertyTypes.map((item) => (
                <div key={item.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                  <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
            {richContent.propertyTypesCtaLabel ? (
              <div className="mt-10 text-center">
                <a
                  href={
                    useHomeBookingForm
                      ? quoteHref
                      : (richContent.propertyTypesCtaHref ?? '#free-quote')
                  }
                  className="inline-flex items-center justify-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-50 px-7 py-3.5 rounded-full font-semibold transition-colors"
                >
                  {richContent.propertyTypesCtaLabel}
                </a>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {richContent?.whyHeading ?? `Why Choose Pest Control 99 in ${area.name}`}
            </h2>
            <p className="mt-3 text-gray-600">
              {richContent?.whySubheading ??
                'A local team you can trust, backed by warranty and safe, approved treatments.'}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {whyItems.map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-green-600/10 text-green-700 flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          {richContent?.officeDetail ? (
            <p className="mt-10 text-center text-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
              <span className="font-semibold text-gray-800">Pune office: </span>
              {richContent.officeDetail}
            </p>
          ) : null}
        </div>
      </section>

      {/* ===================== PROCESS ===================== */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-green-50 via-white to-blue-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {richContent?.processHeading ?? 'How Our Service Works'}
            </h2>
            <p className="mt-3 text-gray-600">
              {richContent?.processSubheading ??
                'A simple, proven 4-step process from booking to lasting protection.'}
            </p>
          </div>
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-5xl mx-auto ${
              processSteps.length > 4 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
            }`}
          >
            {processSteps.map((p) => (
              <div key={p.step} className="relative bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-center">
                <div className="w-12 h-12 mx-auto rounded-full bg-green-600 text-white flex items-center justify-center text-lg font-bold mb-4">
                  {p.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900">{p.title}</h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          {richContent?.processCtaLabel ? (
            <div className="mt-10 text-center">
              <a
                href={quoteHref}
                className="inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-7 py-3.5 rounded-full font-semibold shadow-lg shadow-green-600/20 transition-colors"
              >
                {richContent.processCtaLabel}
              </a>
            </div>
          ) : null}
        </div>
      </section>

      {/* ===================== RICH COMMITMENT (rich pages only) ===================== */}
      {richContent && !richContent.finalCtaHeading && (
        <section className="py-12 sm:py-16">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl space-y-5 text-gray-700 text-base sm:text-lg leading-relaxed">
            <p>{richContent.commitmentParagraph}</p>
            <p>{richContent.closingParagraph}</p>
          </div>
        </section>
      )}

      {/* ===================== FAQ ===================== */}
      <AreaPageFAQ areaName={faqLabel} items={faqItems} />

      {/* ===================== NEARBY AREAS ===================== */}
      {!richContent?.areaZones?.length && nearbyAreas.length > 0 && (
        <section className="py-12 sm:py-16 border-t border-gray-100">
          <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6">Also Serving Nearby Areas</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {nearbyAreas.map((nearby) => (
                <Link
                  key={nearby.slug}
                  to={getAreaPath(nearby.slug)}
                  className="inline-flex items-center px-4 py-2 rounded-full bg-green-50 text-green-800 border border-green-200 text-sm font-medium hover:bg-green-100 transition-colors"
                >
                  Pest Control {nearby.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {useHomeBookingForm ? (
        <section className="home-final-cta" aria-labelledby="pune-final-cta-heading">
          <div className="home-final-cta-inner">
            <h2 id="pune-final-cta-heading" className="home-final-cta-title">
              {richContent?.finalCtaHeading ?? `Need Pest Control in ${area.name}?`}
            </h2>
            <p className="home-final-cta-sub">
              {richContent?.finalCtaCopy ??
                'Choose your pest, check the live price, and book a visit in Pune.'}
            </p>
            <div className="home-final-cta-actions">
              <a className="home-final-cta-primary" href="#get-quote">
                Book Your Service <span aria-hidden="true">→</span>
              </a>
              <a className="home-final-cta-secondary" href={`tel:${BUSINESS.phoneTel}`}>
                Call {BUSINESS.phoneDisplay}
              </a>
              <a
                className="home-final-cta-secondary"
                href={whatsAppUrl('Hi Pest Control 99, I want to book pest control in Pune.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp us
              </a>
            </div>
            {richContent?.officeDetail ? (
              <p className="mt-6 text-center text-sm text-gray-600 max-w-3xl mx-auto leading-relaxed">
                <span className="font-semibold text-gray-800">Pune office: </span>
                {richContent.officeDetail}
              </p>
            ) : null}
          </div>
        </section>
      ) : (
        <section className="area-callback-hero area-callback-hero--footer" aria-label={`Book pest control in ${area.name}`}>
          <div className="area-callback-hero-inner">
            <CallbackLeadForm
              formId="final-callback"
              defaultCity={area.name}
              leadSource={`Area Page | ${areaPath} | Footer Callback`}
              pageLabel={`${area.name} area page footer`}
              adsConversionSource={area.slug === 'pune' ? 'pune' : undefined}
            />
            {richContent?.officeDetail ? (
              <p className="area-callback-office-note">{richContent.officeDetail}</p>
            ) : null}
          </div>
        </section>
      )}
    </div>
  );
}
