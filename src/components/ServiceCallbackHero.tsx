import CallbackLeadForm, { type CallbackPest } from '@/components/CallbackLeadForm';

type ServiceCallbackHeroProps = {
  pest: CallbackPest;
  pagePath: string;
  pageLabel: string;
};

/** Dark navy band with the compact callback form — first thing on service pages. */
export default function ServiceCallbackHero({
  pest,
  pagePath,
  pageLabel,
}: ServiceCallbackHeroProps) {
  return (
    <section className="area-callback-hero" aria-label="Request a free callback">
      <div className="area-callback-hero-inner">
        <CallbackLeadForm
          formId="free-quote"
          defaultPest={pest}
          defaultCity="Mumbai"
          leadSource={`Service Page | ${pagePath} | Callback`}
          pageLabel={pageLabel}
        />
      </div>
    </section>
  );
}
