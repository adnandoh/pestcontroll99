import { Link } from 'react-router-dom';
import AppImage from '@/components/AppImage';
import {
  BUSINESS,
  DEFAULT_WHATSAPP_MESSAGE,
  OFFICE_LOCATIONS,
  SITE_LOGO,
  SOCIAL_LINKS,
  whatsAppUrl,
} from '@/config/business';
import { HEADER_CITIES } from '@/config/headerCities';

function SocialLinks() {
  return (
    <ul className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
      {SOCIAL_LINKS.map((profile) => (
        <li key={profile.key}>
          <a
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer me"
            aria-label={`${BUSINESS.brandName} on ${profile.label}`}
            title={profile.label}
            className="text-white/80 transition-colors hover:text-green-bright"
          >
            {profile.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="text-slate-light overflow-hidden font-sans">
      <div className="relative bg-navy-dark pt-10 pb-8 sm:pt-12 sm:pb-10 border-t border-white/10 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.06] to-transparent"
          aria-hidden="true"
        />

        <div className="container mx-auto px-6 sm:px-4 relative z-10">
          {/* Main navigation columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-8 items-start">
            {/* Brand + quick contact */}
            <div>
              <Link
                to="/"
                className="inline-block bg-white rounded-xl px-4 py-3 mb-5 shadow-md ring-1 ring-white/10"
              >
                <AppImage
                  src={SITE_LOGO.src}
                  alt={SITE_LOGO.alt}
                  width={SITE_LOGO.width}
                  height={SITE_LOGO.height}
                  className="h-auto w-[148px] sm:w-[160px] object-contain"
                />
              </Link>

              <div className="space-y-3 text-sm text-white/80">
                <a
                  href={`tel:${BUSINESS.phoneTel}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 text-green-bright shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  {BUSINESS.phoneDisplay}
                </a>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors break-all"
                >
                  <svg className="w-4 h-4 text-green-bright shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  {BUSINESS.email}
                </a>
                <a
                  href={whatsAppUrl(DEFAULT_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-3.5 py-2 text-white hover:bg-white/10 transition-colors"
                >
                  WhatsApp Us
                </a>
              </div>

              <div className="mt-5">
                <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-white/60">
                  Follow Us
                </p>
                <SocialLinks />
              </div>
            </div>

            <div>
              <h4 className="mb-4 border-b border-white/20 pb-2">
                Our Services
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/services/cockroach-pest-control" className="footer-link hover:text-green-bright transition-colors">
                    Cockroach Control
                  </Link>
                </li>
                <li>
                  <Link to="/services/rodent-pest-control" className="footer-link hover:text-green-bright transition-colors">
                    Rodent Control
                  </Link>
                </li>
                <li>
                  <Link to="/services/mosquito-pest-control" className="footer-link hover:text-green-bright transition-colors">
                    Mosquito Control
                  </Link>
                </li>
                <li>
                  <Link to="/services/termite-pest-control" className="footer-link hover:text-green-bright transition-colors">
                    Termite Control
                  </Link>
                </li>
                <li>
                  <Link to="/services/wood-borer-control" className="footer-link hover:text-green-bright transition-colors">
                    Wood Borer Control
                  </Link>
                </li>
                <li>
                  <Link to="/services/bed-bug-pest-control" className="footer-link hover:text-green-bright transition-colors">
                    Bed Bug Control
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 border-b border-white/20 pb-2">
                Service Areas
              </h4>
              <ul className="space-y-2.5 text-sm">
                {HEADER_CITIES.map((city) => (
                  <li key={city.name}>
                    <Link
                      to={city.href}
                      className="footer-link hover:text-green-bright transition-colors"
                    >
                      {city.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href="/#areas-we-serve"
                    className="footer-link hover:text-green-bright transition-colors"
                  >
                    All localities
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 border-b border-white/20 pb-2">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/" className="footer-link hover:text-green-bright transition-colors">Home</Link></li>
                <li><Link to="/about" className="footer-link hover:text-green-bright transition-colors">About Us</Link></li>
                <li><Link to="/brochure" className="footer-link hover:text-green-bright transition-colors">Pricing</Link></li>
                <li><a href="/#reviews" className="footer-link hover:text-green-bright transition-colors">Reviews</a></li>
                <li><Link to="/blog" className="footer-link hover:text-green-bright transition-colors">Blog</Link></li>
                <li><a href="/#faq" className="footer-link hover:text-green-bright transition-colors">FAQ</a></li>
                <li><Link to="/book-now/" className="footer-link hover:text-green-bright transition-colors">Book Now</Link></li>
                <li><Link to="/quote" className="footer-link hover:text-green-bright transition-colors">Get Free Quote</Link></li>
                <li>
                  <a href="/sitemap.xml" className="footer-link hover:text-green-bright transition-colors">
                    Sitemap
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Office addresses — full-width compact grid */}
          <div className="mt-8 pt-8 border-t border-white/20">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 text-sm">
              {OFFICE_LOCATIONS.map((office) => (
                <div key={office.label}>
                  <p className="text-white text-xs font-semibold mb-1.5">{office.label}</p>
                  <p className="leading-snug text-white/75">{office.full}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-black text-white py-4 border-t border-white/10">
        <div className="container mx-auto px-6 sm:px-4 pr-20 sm:pr-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm">
            <p className="text-white/70">
              © {new Date().getFullYear()} All Rights Reserved By{' '}
              <span className="text-white font-medium">{BUSINESS.legalName}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 text-white/60">
              <Link to="/terms-and-conditions" className="footer-link hover:text-green-bright transition-colors">
                Terms &amp; Conditions
              </Link>
              <span className="text-white/20" aria-hidden="true">|</span>
              <Link to="/privacy-policy" className="footer-link hover:text-green-bright transition-colors">
                Privacy Policy
              </Link>
              <span className="text-white/20" aria-hidden="true">|</span>
              <Link to="/refund-policy" className="footer-link hover:text-green-bright transition-colors">
                Refund Policy
              </Link>
              <span className="text-white/20" aria-hidden="true">|</span>
              <Link to="/contact" className="footer-link hover:text-green-bright transition-colors">
                Contact Us
              </Link>
              <span className="text-white/20" aria-hidden="true">|</span>
              <a href="/sitemap.xml" className="footer-link hover:text-green-bright transition-colors">
                Sitemap
              </a>
              <span className="text-white/20" aria-hidden="true">|</span>
              <Link to="/data-deletion" className="footer-link hover:text-green-bright transition-colors">
                Data Deletion
              </Link>
              <span className="text-white/20" aria-hidden="true">|</span>
              <Link to="/delete-account" className="footer-link hover:text-green-bright transition-colors">
                Delete Account
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
