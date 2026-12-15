import Image from "next/image";
import Link from "next/link";

interface AuthorBoxProps {
  lang: "en" | "ar";
  reviewedBy?: { name: string; title: string; href?: string; verbAr?: string };
}

const COPY = {
  en: {
    heading: "Written by Counselor Sama Eissa",
    line: "Founder and Clinical Director, Sama Wellness Therapy. MA in Counseling Psychology, American University in Cairo (AUC). Individual and couples therapist.",
    linkText: "View profile →",
    linkHref: "/team",
    photoAlt: "Counselor Sama Eissa",
    fontFamily: "var(--font-body)",
    headingFont: "var(--font-display)",
  },
  ar: {
    heading: "كتبته الكاونسلر سما عيسى",
    line: "المؤسسة والمديرة الإكلينيكية لسما ويلنس. ماجستير علم النفس من الجامعة الأمريكية بالقاهرة. معالجة فردية وزوجية.",
    linkText: "شوف الملف الكامل ←",
    linkHref: "/ar/team",
    photoAlt: "الكاونسلر سما عيسى",
    fontFamily: "var(--font-tajawal)",
    headingFont: "var(--font-tajawal)",
  },
};

export default function AuthorBox({ lang, reviewedBy }: AuthorBoxProps) {
  const t = COPY[lang];
  const isAr = lang === "ar";

  return (
    <div
      style={{
        marginTop: "40px",
        padding: "24px",
        backgroundColor: "var(--color-linen)",
        borderRadius: "12px",
        borderLeft: isAr ? undefined : "4px solid var(--color-burgundy)",
        borderRight: isAr ? "4px solid var(--color-burgundy)" : undefined,
        display: "flex",
        alignItems: "flex-start",
        gap: "16px",
        textAlign: isAr ? "right" : "left",
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: "56px",
          height: "56px",
          borderRadius: "50%",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Image
          src="/team/sama-v3.webp"
          alt={t.photoAlt}
          fill
          sizes="56px"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontFamily: t.headingFont,
            fontSize: "1rem",
            fontWeight: 400,
            color: "var(--color-charcoal)",
            marginBottom: "6px",
          }}
        >
          {t.heading}
        </p>
        <p
          style={{
            fontFamily: t.fontFamily,
            fontSize: "14px",
            lineHeight: isAr ? 1.8 : 1.6,
            color: "#666",
            marginBottom: reviewedBy ? "8px" : "10px",
          }}
        >
          {t.line}
        </p>
        {reviewedBy && (
          <p
            style={{
              fontFamily: t.fontFamily,
              fontSize: "13px",
              lineHeight: isAr ? 1.8 : 1.6,
              color: "#666",
              marginBottom: "10px",
            }}
          >
            {isAr ? `${reviewedBy.verbAr ?? "راجعه"}: ` : "Reviewed by "}
            {reviewedBy.href ? (
              <Link
                href={reviewedBy.href}
                style={{ color: "var(--color-burgundy)", textDecoration: "underline" }}
              >
                {reviewedBy.name}
              </Link>
            ) : (
              reviewedBy.name
            )}
            {isAr ? `، ${reviewedBy.title}` : `, ${reviewedBy.title}`}
          </p>
        )}
        <Link
          href={t.linkHref}
          style={{
            fontFamily: t.fontFamily,
            fontSize: "13px",
            color: "var(--color-burgundy)",
            textDecoration: "underline",
          }}
        >
          {t.linkText}
        </Link>
      </div>
    </div>
  );
}
