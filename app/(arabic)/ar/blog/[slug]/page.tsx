import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPostsAr, getPostBySlugAr } from "@/lib/blog-data-ar";
import { getRelatedPosts } from "@/lib/related-posts";
import { formatLastUpdated } from "@/lib/format-date";
import ScrollReveal from "@/components/ScrollReveal";
import FinalCTAAr from "@/components/ar/FinalCTAAr";
import BlogCTAAr from "@/components/ar/BlogCTAAr";
import InlineBookingButtonAr from "@/components/ar/InlineBookingButtonAr";
import AuthorBox from "@/components/AuthorBox";

const SITE_URL = "https://www.samawellnesstherapy.com";

export function generateStaticParams() {
  return blogPostsAr.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlugAr(slug);
  if (!post) return {};
  const canonicalUrl = `${SITE_URL}/ar/blog/${slug}`;
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "ar": canonicalUrl,
        "en": `${SITE_URL}/blog/${slug}`,
        "x-default": `${SITE_URL}/blog/${slug}`,
      },
    },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      type: "article",
      url: canonicalUrl,
      locale: "ar_EG",
      siteName: "سما ويلنس ثيرابي",
      publishedTime: post.publishDate,
      authors: [post.author],
      images: [
        {
          url: `${SITE_URL}${post.image}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle,
      description: post.metaDescription,
      images: [`${SITE_URL}${post.image}`],
    },
  };
}

function renderMarkdown(content: string) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let i = 0;
  let listItems: string[] = [];

  const flushList = () => {
    if (listItems.length > 0) {
      elements.push(
        <ul
          key={`list-${i}`}
          style={{
            paddingRight: "24px",
            paddingLeft: 0,
            marginBottom: "20px",
            fontFamily: "var(--font-tajawal)",
            fontSize: "16px",
            lineHeight: 2,
            color: "var(--color-charcoal)",
          }}
        >
          {listItems.map((item, idx) => (
            <li key={idx} style={{ marginBottom: "6px" }}>
              <span dangerouslySetInnerHTML={{ __html: inlineFormat(item) }} />
            </li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("## ")) {
      flushList();
      elements.push(
        <h2
          key={i}
          style={{
            fontFamily: "var(--font-tajawal)",
            fontSize: "1.5rem",
            fontWeight: 400,
            color: "var(--color-charcoal)",
            marginTop: "40px",
            marginBottom: "16px",
            lineHeight: 1.5,
          }}
        >
          {line.replace("## ", "")}
        </h2>
      );
    } else if (line.startsWith("- ")) {
      listItems.push(line.replace("- ", ""));
    } else if (line.trim() === "{{BOOKING_CTA_BUTTON}}") {
      flushList();
      elements.push(<InlineBookingButtonAr key={i} />);
    } else if (line.trim() === "") {
      flushList();
    } else {
      flushList();
      elements.push(
        <p
          key={i}
          style={{
            fontFamily: "var(--font-tajawal)",
            fontSize: "16px",
            lineHeight: 2,
            color: "var(--color-charcoal)",
            marginBottom: "20px",
          }}
          dangerouslySetInnerHTML={{ __html: inlineFormat(line) }}
        />
      );
    }
    i++;
  }
  flushList();
  return elements;
}

function inlineFormat(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>");
}

export default async function BlogPostPageAr({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlugAr(slug);
  if (!post) notFound();

  const otherPosts = getRelatedPosts(post, blogPostsAr, "/ar/blog");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: `${SITE_URL}${post.image}`,
    author: {
      "@type": "Person",
      name: "سما عيسى",
      jobTitle: "المؤسسة والمديرة الإكلينيكية",
      alumniOf: "American University in Cairo",
      url: `${SITE_URL}/ar/team`,
    },
    publisher: {
      "@type": "Organization",
      name: "سما ويلنس ثيرابي",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    datePublished: post.publishDate,
    dateModified: post.updatedDate ?? post.publishDate,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/ar/blog/${slug}`,
    },
    inLanguage: "ar",
  };

  const faqJsonLd =
    post.faqs && post.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        id="blog-jsonld-ar"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqJsonLd && (
        <script
          id="blog-faq-jsonld-ar"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}

      <style>{`
        .blog-post-related { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .blog-post-card { transition: box-shadow 0.3s ease, transform 0.2s ease; cursor: pointer; text-decoration: none; color: inherit; display: block; }
        .blog-post-card:hover { box-shadow: 0 8px 30px rgba(0,0,0,0.1); transform: translateY(-3px); }
        @media (max-width: 768px) { .blog-post-related { grid-template-columns: 1fr; } }
      `}</style>

      {/* Hero Image */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "420px",
          marginTop: "var(--navbar-height)",
        }}
      >
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: post.imagePosition || "center" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.5))",
          }}
        />
      </div>

      {/* Article Content */}
      <article
        style={{
          maxWidth: "720px",
          margin: "-60px auto 0",
          padding: "40px 32px 50px",
          backgroundColor: "#fff",
          borderRadius: "16px 16px 0 0",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div style={{ marginBottom: "24px" }}>
          <span
            style={{
              display: "inline-block",
              fontSize: "11px",
              fontFamily: "var(--font-tajawal)",
              color: "var(--color-burgundy)",
              backgroundColor: "rgba(123,45,62,0.08)",
              padding: "4px 12px",
              borderRadius: "12px",
              marginBottom: "16px",
            }}
          >
            {post.category}
          </span>
          <h1
            style={{
              fontFamily: "var(--font-tajawal)",
              fontSize: "2.2rem",
              fontWeight: 400,
              color: "var(--color-charcoal)",
              lineHeight: 1.5,
              marginBottom: "14px",
            }}
          >
            {post.title}
          </h1>
          <p
            style={{
              fontFamily: "var(--font-tajawal)",
              fontSize: "13px",
              color: "#999",
            }}
          >
            {post.author} &middot; {post.readTime} &middot; {post.date} &middot;{" "}
            {formatLastUpdated(post.updatedDate ?? post.publishDate, "ar")}
          </p>
        </div>

        <div
          style={{
            width: "60px",
            height: "3px",
            backgroundColor: "var(--color-burgundy)",
            borderRadius: "2px",
            marginBottom: "32px",
          }}
        />

        {renderMarkdown(post.content)}

        {post.references && post.references.length > 0 && (
          <div style={{ marginTop: "32px" }}>
            <h2
              style={{
                fontFamily: "var(--font-tajawal)",
                fontSize: "1.5rem",
                fontWeight: 400,
                color: "var(--color-charcoal)",
                marginBottom: "16px",
                lineHeight: 1.5,
              }}
            >
              المراجع
            </h2>
            <ul
              style={{
                paddingRight: "20px",
                paddingLeft: 0,
                margin: 0,
                fontFamily: "var(--font-tajawal)",
                fontSize: "14px",
                lineHeight: 2,
                color: "#666",
              }}
            >
              {post.references.map((ref, i) => (
                <li key={i} style={{ marginBottom: "6px" }}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: "var(--color-burgundy)",
                      textDecoration: "underline",
                    }}
                  >
                    {ref.title}
                  </a>
                  {ref.publisher ? ` — ${ref.publisher}` : null}
                </li>
              ))}
            </ul>
          </div>
        )}

        <AuthorBox lang="ar" reviewedBy={post.reviewedBy} />

        {/* CTA */}
        <BlogCTAAr />
      </article>

      {/* Related Articles */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "50px 24px 60px",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-tajawal)",
            fontSize: "1.5rem",
            fontWeight: 400,
            color: "var(--color-charcoal)",
            textAlign: "center",
            marginBottom: "32px",
          }}
        >
          المزيد من مدونتنا
        </h2>
        <div className="blog-post-related">
          {otherPosts.map((p) => (
            <Link
              key={p.slug}
              href={`/ar/blog/${p.slug}`}
              className="blog-post-card"
              style={{
                backgroundColor: "#fff",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid var(--color-sand)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "3/2",
                }}
              >
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div style={{ padding: "18px 20px" }}>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "11px",
                    fontFamily: "var(--font-tajawal)",
                    color: "var(--color-burgundy)",
                    backgroundColor: "rgba(123,45,62,0.08)",
                    padding: "3px 10px",
                    borderRadius: "12px",
                    marginBottom: "8px",
                  }}
                >
                  {p.category}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-tajawal)",
                    fontSize: "1.05rem",
                    fontWeight: 400,
                    color: "var(--color-charcoal)",
                    lineHeight: 1.5,
                  }}
                >
                  {p.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ScrollReveal>
        <FinalCTAAr />
      </ScrollReveal>
    </>
  );
}
