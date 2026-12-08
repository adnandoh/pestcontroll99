import { Link } from 'react-router-dom';
import AppImage from '@/components/AppImage';
import PageMeta from '@/components/PageMeta';
import ServiceAreaLinks from '@/components/ServiceAreaLinks';
import ServiceReviewsSection from '@/components/ServiceReviewsSection';
import { BUSINESS, whatsAppUrl } from '@/config/business';

export default function BedBugPestControlPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Bed Bug Pest Control Mumbai',
    description:
      'Professional bed bug control in Mumbai, Thane & Navi Mumbai with mattress, sofa and crack-and-crevice treatment. Same-day service available.',
    provider: {
      '@type': 'LocalBusiness',
      name: BUSINESS.brandName,
      telephone: BUSINESS.phoneTel,
    },
    areaServed: [
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Thane' },
      { '@type': 'City', name: 'Navi Mumbai' },
      { '@type': 'City', name: 'Pune' },
      { '@type': 'City', name: 'Lonavala' },
    ],
    serviceType: 'Bed Bug Control',
    offers: {
      '@type': 'Offer',
      description: 'Same-day bed bug treatment from ₹2,000 (brochure starting rate, excl. GST)',
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <PageMeta
        title="Bed Bug Control in Mumbai | Mattress & Sofa Treatment"
        description="Same-day bed bug control in Mumbai, Navi Mumbai, Thane, Pune & Lonavala. Mattress, sofa and crack-and-crevice treatment. Starting from ₹2,000. Call +91 77100 32627."
        keywords="bed bug control mumbai, bed bug treatment, bed bug pest control, mattress bed bug removal"
        canonical="https://www.pestcontrol99.com/services/bed-bug-pest-control/"
        ogUrl="https://www.pestcontrol99.com/services/bed-bug-pest-control/"
      />

      <section className="relative bg-gradient-to-br from-green-50 via-white to-blue-50 py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                  Bed Bug Control Mumbai —{' '}
                  <span className="text-green-600">Stop the Itch. Sleep Peacefully Again.</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Waking up with bites? We treat mattresses, sofas and cracks where bed bugs
                  hide — same-day slots across Mumbai, Navi Mumbai, Thane, Pune and Lonavala.
                </p>
                <p className="text-lg text-gray-700 font-medium">
                  Starting from ₹2,000 (1RK brochure rate, excl. GST). Exact price confirmed
                  before we start.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/book-now/" className="btn btn-cta btn-quote shadow-lg hover:shadow-xl">
                  Get Instant Quote →
                </Link>
                <a
                  href={whatsAppUrl(
                    'Hello Pest Control 99, I need bed bug control. Please share details and pricing.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-600 font-semibold rounded-full border-2 border-green-600 hover:bg-green-50 transition-colors duration-300"
                >
                  WhatsApp: {BUSINESS.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="relative">
              <AppImage
                src="/images/home-offer/offer-bedbug.webp"
                alt="Bed bugs on fabric — professional bed bug control in Mumbai"
                width={600}
                height={400}
                className="rounded-2xl shadow-2xl"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8 text-center">
              Why Bed Bugs Spread So Fast
            </h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                Bed bugs hitchhike on luggage, second-hand furniture and shared walls. They hide
                in mattress seams, sofa joints, skirting and electrical outlets — and feed at
                night while you sleep.
              </p>
              <p className="text-center font-semibold text-red-600 bg-red-50 p-4 rounded-lg">
                A small cluster can grow into a full infestation in weeks. Spotting one often
                means more are nearby.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center">
              Where We Treat
            </h2>
            <div className="space-y-6 text-lg text-gray-700">
              {[
                'Mattress seams, headboards and bed frames',
                'Sofas, chairs and upholstered furniture',
                'Skirting boards, cracks and wall junctions',
                'Wardrobes, luggage areas and soft furnishings',
              ].map((item) => (
                <div key={item} className="flex items-start space-x-4">
                  <div className="bg-green-100 text-green-700 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">✓</span>
                  </div>
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-8">
              How Our Bed Bug Treatment Works
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              We inspect, treat mattresses and furniture, and target cracks and crevices where
              eggs and adults hide. Follow-up visits are planned when needed so the infestation
              does not bounce back.
            </p>
            <Link to="/book-now/" className="btn btn-cta btn-quote shadow-lg hover:shadow-xl">
              Book Bed Bug Treatment
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center">
              How the visit works
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  step: '1',
                  title: 'Inspect',
                  desc: 'We check beds, sofas, skirting and likely harbourage points and confirm the infestation level before quoting.',
                },
                {
                  step: '2',
                  title: 'Treat',
                  desc: 'Mattress, sofa and crack-and-crevice treatment targeting adults and eggs in hiding spots.',
                },
                {
                  step: '3',
                  title: 'Follow-up',
                  desc: 'We share prep and after-care steps. If needed, a follow-up visit helps clear remaining activity.',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                    <span className="text-2xl font-bold text-green-600">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center">
              Why choose us
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  title: 'Upfront pricing',
                  desc: 'Brochure starting rate from ₹2,000 for 1RK. Exact price confirmed before treatment starts — no doorstep surprises.',
                },
                {
                  title: 'Same-day slots',
                  desc: 'Same-day bed bug visits available across Mumbai, Navi Mumbai, Thane, Pune and Lonavala when slots allow.',
                },
                {
                  title: 'Mattress & sofa focus',
                  desc: 'Treatment targets the places bed bugs actually live — not just a room spray.',
                },
                {
                  title: 'Clear prep guidance',
                  desc: 'We tell you what to wash, bag or move before the visit so treatment works better.',
                },
                {
                  title: 'Licensed technicians',
                  desc: 'ID-verified team with PPE and a written service report after the job.',
                },
                {
                  title: 'Follow-up support',
                  desc: 'If activity continues, we plan the next visit so the infestation is fully controlled.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-4">{card.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceReviewsSection service="bed-bug" className="" />

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-12 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              {[
                {
                  q: 'How much does bed bug control cost in Mumbai?',
                  a: 'Brochure starting rates begin at ₹2,000 for a 1RK. Final price depends on home size and infestation level and is confirmed before we start.',
                },
                {
                  q: 'Do I need to throw away my mattress?',
                  a: 'Usually no. Most cases are treated on-site. We advise if any item cannot be salvaged after inspection.',
                },
                {
                  q: 'How soon can I sleep in the room?',
                  a: 'We share safe re-entry and laundry steps after treatment. Most homes can return to normal use once prep guidance is followed.',
                },
                {
                  q: 'Will one visit be enough?',
                  a: 'Light infestations may clear in one visit. Heavier cases often need a planned follow-up because eggs hatch over time.',
                },
              ].map((item) => (
                <div
                  key={item.q}
                  className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
                >
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{item.q}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ServiceAreaLinks />

      <section className="py-16 bg-green-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Ready for peaceful sleep again?</h2>
          <p className="text-lg mb-8 opacity-95">
            Book bed bug treatment online or talk to our team now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/book-now/"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-green-700 font-semibold rounded-full hover:bg-green-50 transition-colors"
            >
              Book Now →
            </Link>
            <a
              href={`tel:${BUSINESS.phoneTel}`}
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            >
              Call {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
