import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import SiteFooter from '@/components/SiteFooter';
import ScrollReveal from '@/components/ScrollReveal';
import { INSIGHTS, getInsight } from '@/lib/insights';

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/insights/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.datePublished,
      images: [post.img],
    },
  };
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getInsight(slug);
  if (!post) notFound();

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.metaDescription,
    image: `https://www.diarchgroup.com${post.img}`,
    datePublished: post.datePublished,
    mainEntityOfPage: `https://www.diarchgroup.com/insights/${post.slug}`,
    author: { '@type': 'Organization', name: 'Diarch Group' },
    publisher: {
      '@type': 'Organization',
      name: 'Diarch Group',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.diarchgroup.com/diarch_group.png',
      },
    },
  };

  const others = INSIGHTS.filter((i) => i.slug !== post.slug);

  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <article className="article">
          <section className="contact-hero">
            <div className="container">
              <div className="eyebrow">
                {post.vertical} · {post.date}
              </div>
              <h1 className="display h1" style={{ maxWidth: '900px' }}>
                {post.title}
              </h1>
              <p className="lede" style={{ maxWidth: '640px', marginTop: '24px' }}>
                {post.excerpt}
              </p>
            </div>
          </section>

          <section className="contact-body reveal">
            <div className="container">
              <Image
                src={post.img}
                alt={post.alt}
                className="article-img"
                width={1200}
                height={800}
                sizes="(max-width: 900px) 100vw, 900px"
                quality={70}
                priority
              />
              <div className="article-body">
                {post.body.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>

              <div className="article-more">
                <div className="eyebrow">More from Diarch</div>
                <ul>
                  {others.map((o) => (
                    <li key={o.slug}>
                      <a href={`/insights/${o.slug}`} className="link-text">
                        {o.title}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="/verticals" className="link-text">
                      All 12 Diarch Group verticals
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
