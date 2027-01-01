import PageMeta from '@/components/PageMeta';
import { lazy, Suspense } from 'react';
import HomeQuoteForm from '@/components/HomeQuoteForm';
import HomeBookingHero from '@/components/HomeBookingHero';
import HomeDeepCleaningBanner from '@/components/HomeDeepCleaningBanner';
import HomeAboutSection from '@/components/HomeAboutSection';
import HomeWhyChooseSection from '@/components/HomeWhyChooseSection';
import HomeHowItWorksSection from '@/components/HomeHowItWorksSection';
import HomeSafetySection from '@/components/HomeSafetySection';
import HomePricingSection from '@/components/HomePricingSection';
import HomeNearYouSection from '@/components/HomeNearYouSection';
import HomeGuidesSection from '@/components/HomeGuidesSection';
import HomeFaqSection from '@/components/HomeFaqSection';
import HomeFinalCtaSection from '@/components/HomeFinalCtaSection';

const HelpBookingCallbackModal = lazy(() => import('@/components/HelpBookingCallbackModal'));
const OurServicesSection = lazy(() => import('@/components/OurServicesSection'));
const TrustSection = lazy(() => import('@/components/TrustSection'));

export default function Home() {
  return (
    <div className="home-page-with-sticky-cta">
      <PageMeta
        title="Pest Control in Mumbai | Safe, Same-Day & Certified Services"
        description="Trusted pest control in Mumbai, Navi Mumbai, Thane, Pune & Lonavala. 100% safe, herbal treatments for homes & offices. Same-day service, 365-day warranty. Book now!"
        keywords="pest control mumbai, professional pest control services, same-day pest control, pest control thane, pest control navi mumbai"
        canonical="https://www.pestcontrol99.com/"
        ogUrl="https://www.pestcontrol99.com/"
      />

      <div className="home-hero-block">
        <HomeBookingHero
          form={<HomeQuoteForm />}
          afterForm={<HomeDeepCleaningBanner />}
        />
      </div>

      <Suspense fallback={null}>
        <OurServicesSection />
      </Suspense>

      <HomeAboutSection />

      <Suspense fallback={null}>
        <HelpBookingCallbackModal delayMs={5000} storageKey="pc99_help_callback_shown_home" />
      </Suspense>

      <HomeWhyChooseSection />

      <HomeHowItWorksSection />

      <HomeSafetySection />

      <HomePricingSection />

      <HomeNearYouSection />

      <div id="reviews" className="home-reviews-anchor">
        <Suspense fallback={null}>
          <TrustSection />
        </Suspense>
      </div>

      <HomeGuidesSection />

      <HomeFaqSection />

      <HomeFinalCtaSection />
    </div>
  );
}
