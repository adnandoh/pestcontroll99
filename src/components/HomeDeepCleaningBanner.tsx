import AppImage from '@/components/AppImage';

const DEEP_CLEANING_URL = 'https://www.deepcleaning99.com/';
const BANNER = {
  src: '/images/deep-cleaning-home-banner.jpg',
  width: 1024,
  height: 274,
} as const;

export default function HomeDeepCleaningBanner() {
  return (
    <a
      className="home-deepclean-banner"
      href={DEEP_CLEANING_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Explore our Deep Cleaning Services on DeepCleaning99.com"
    >
      <AppImage
        src={BANNER.src}
        alt="Professional Deep Cleaning for a healthier home and office. Explore our Deep Cleaning Services."
        width={BANNER.width}
        height={BANNER.height}
        priority
        sizes="(min-width: 900px) 1120px, 100vw"
        className="home-deepclean-banner-img"
      />
    </a>
  );
}
