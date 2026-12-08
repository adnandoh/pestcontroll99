export type AreaZoneGroup = {
  zone: string;
  localities: string[];
};

export type AreaPropertyType = {
  title: string;
  description: string;
};

export type AreaWhyItem = {
  title: string;
  description: string;
};

export type AreaProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type AreaRichContent = {
  pageTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  /** Overrides the default “Pest Control in {area}” pill above the H1. */
  heroBadge?: string;
  /** Short benefit bullets under the hero copy (ads landings). */
  heroBullets?: string[];
  /** When true, show H1/eyebrow above the callback form (not screen-reader only). */
  showHeroCopy?: boolean;
  /** Overrides default section H2s for landing pages with a distinct topic (e.g. monsoon). */
  introHeading?: string;
  servicesHeading?: string;
  servicesSubheading?: string;
  servicesCtaLabel?: string;
  servicesCtaHref?: string;
  breadcrumbLabel?: string;
  faqAreaLabel?: string;
  introParagraphs: string[];
  servicesOffered: string[];
  serviceDescriptions?: Record<string, string>;
  /** Pune-style locality groups for Google Ads landings. */
  areaZonesHeading?: string;
  areaZonesIntro?: string;
  areaZonesNote?: string;
  areaZones?: AreaZoneGroup[];
  propertyTypesHeading?: string;
  propertyTypes?: AreaPropertyType[];
  propertyTypesCtaLabel?: string;
  propertyTypesCtaHref?: string;
  whyHeading?: string;
  whySubheading?: string;
  whyItems?: AreaWhyItem[];
  processHeading?: string;
  processSubheading?: string;
  processSteps?: AreaProcessStep[];
  processCtaLabel?: string;
  officeDetail?: string;
  commitmentParagraph: string;
  closingParagraph: string;
  finalCtaHeading?: string;
  finalCtaCopy?: string;
  phoneCta: string;
  keywords: string;
  faq: { id: string; question: string; answer: string }[];
};
