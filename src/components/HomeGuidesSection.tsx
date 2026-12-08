import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs } from '@/lib/api';

type GuidePost = {
  id: number | string;
  title: string;
  slug: string;
  featured_image?: string | null;
  image_thumbnail?: string | null;
  reading_time?: number | null;
  category?: { name?: string; slug?: string } | null;
};

const PREFERRED_SLUGS = [
  'cockroach-pest-control-mumbai-monsoon-humidity',
  'termite-treatment-during-monsoon-mumbai',
  'rodent-control-rainy-season-mumbai-monsoon',
] as const;

/** Published guides used when the local blogs API is empty. */
const FALLBACK_GUIDES: GuidePost[] = [
  {
    id: 'fallback-cockroach',
    title:
      'Cockroach Problems in Humidity: How Mumbai Residents Can Protect Their Homes During Monsoon',
    slug: 'cockroach-pest-control-mumbai-monsoon-humidity',
    featured_image:
      'https://vacation-blog-user.s3.ap-south-1.amazonaws.com/featured_images/2026/05/9907f9408cc14d1c87a629d1b6e29250.webp',
    reading_time: 7,
  },
  {
    id: 'fallback-termite',
    title:
      'Termite Treatment During Monsoon in Mumbai: Protect Your Property from Hidden Damage',
    slug: 'termite-treatment-during-monsoon-mumbai',
    featured_image:
      'https://vacation-blog-user.s3.ap-south-1.amazonaws.com/featured_images/2026/05/1814f2f99f9b43b48928e60bd8017801.webp',
    reading_time: 7,
  },
  {
    id: 'fallback-rodent',
    title:
      'Rodent Control in Rainy Season: Protect Your Mumbai Home and Business During Monsoon',
    slug: 'rodent-control-rainy-season-mumbai-monsoon',
    featured_image:
      'https://vacation-blog-user.s3.ap-south-1.amazonaws.com/featured_images/2026/05/96e1a00135b644ad8bd39da00c7656c5.webp',
    reading_time: 8,
  },
];

function categoryLabel(post: GuidePost): string {
  const title = post.title.toLowerCase();
  if (title.includes('cockroach')) return 'Cockroach control';
  if (title.includes('termite')) return 'Termite control';
  if (title.includes('rodent') || title.includes('rat')) return 'Rodent control';
  if (title.includes('bed bug')) return 'Bed bug control';
  if (title.includes('mosquito')) return 'Mosquito control';
  if (title.includes('monsoon') || title.includes('rainy')) return 'Monsoon guide';
  return post.category?.name || 'Pest control guide';
}

function pickGuides(posts: GuidePost[]): GuidePost[] {
  const bySlug = new Map(posts.map((post) => [post.slug, post]));
  const preferred = PREFERRED_SLUGS.map((slug) => bySlug.get(slug)).filter(
    (post): post is GuidePost => Boolean(post),
  );
  if (preferred.length >= 3) return preferred.slice(0, 3);

  const used = new Set(preferred.map((post) => post.slug));
  const rest = posts.filter((post) => !used.has(post.slug));
  return [...preferred, ...rest].slice(0, 3);
}

export default function HomeGuidesSection() {
  const [guides, setGuides] = useState<GuidePost[]>(FALLBACK_GUIDES);

  useEffect(() => {
    let cancelled = false;
    getBlogs({ page: 1, page_size: 12 })
      .then((data) => {
        if (cancelled) return;
        const results = (data?.results || []) as GuidePost[];
        const picked = pickGuides(results);
        if (picked.length > 0) setGuides(picked);
      })
      .catch(() => {
        /* keep FALLBACK_GUIDES */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="home-guides" aria-labelledby="home-guides-heading">
      <div className="home-guides-inner">
        <header className="home-guides-header">
          <h2 id="home-guides-heading" className="home-guides-title">
            Pest Control Guides From Our Field Team
          </h2>
          <p className="home-guides-sub">
            Practical, Mumbai-specific advice — written and reviewed by our
            technicians.
          </p>
        </header>

        <div className="home-guides-grid">
          {guides.map((guide) => {
            const image =
              guide.featured_image ||
              guide.image_thumbnail ||
              '/images/pest-control-technician-hero.webp';
            const minutes = guide.reading_time && guide.reading_time > 0
              ? guide.reading_time
              : null;

            return (
              <article key={guide.slug} className="home-guides-card">
                <Link
                  to={`/blog/${guide.slug}`}
                  className="home-guides-media"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    src={image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={480}
                    height={300}
                  />
                </Link>
                <div className="home-guides-body">
                  <p className="home-guides-meta">
                    {categoryLabel(guide)}
                    {minutes != null ? (
                      <>
                        <span aria-hidden="true"> · </span>
                        {minutes} min read
                      </>
                    ) : null}
                  </p>
                  <h3 className="home-guides-card-title">
                    <Link to={`/blog/${guide.slug}`}>{guide.title}</Link>
                  </h3>
                  <Link to={`/blog/${guide.slug}`} className="home-guides-read">
                    Read guide <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
