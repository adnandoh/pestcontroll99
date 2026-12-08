import CallbackLeadForm from '@/components/CallbackLeadForm';

type AreaQuoteFormSectionProps = {
  areaName: string;
  areaPath: string;
  sectionId?: string;
  className?: string;
};

/** Legacy wrapper — area pages now use the hero CallbackLeadForm. */
export default function AreaQuoteFormSection({
  areaName,
  areaPath,
  sectionId = 'free-quote',
  className = 'area-callback-hero',
}: AreaQuoteFormSectionProps) {
  return (
    <section id={sectionId} className={className}>
      <div className="area-callback-hero-inner">
        <CallbackLeadForm
          formId={sectionId}
          defaultCity={areaName}
          leadSource={`Area Page | ${areaPath} | Callback`}
          pageLabel={`${areaName} area page`}
        />
      </div>
    </section>
  );
}
