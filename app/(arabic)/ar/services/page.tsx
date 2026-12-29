/* صفحة الخدمات — Arabic Services Page
   Navbar + Footer + ContactButton provided by ar/layout.tsx */
import type { Metadata } from "next";
import PageHeroAr from "@/components/ar/PageHeroAr";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "خدمات علاج نفسي واستشارات زوجية في نيو جيزة | سما ويلنس",
  description: "علاج نفسي فردي وزوجي وللأطفال والمراهقين وطب نفسي في عيادتنا بنيو جيزة، قريبة من الشيخ زايد و٦ أكتوبر. ابدأ بتقييم مجاني ١٥ دقيقة مع الكاونسلر سما.",
  alternates: {
    canonical: "/ar/services",
    languages: { ar: "/ar/services", en: "/services", "x-default": "/services" },
  },
  openGraph: {
    title: "خدمات علاج نفسي واستشارات زوجية في نيو جيزة | سما ويلنس",
    description: "علاج نفسي فردي وزوجي وللأطفال والمراهقين وطب نفسي في عيادتنا بنيو جيزة، قريبة من الشيخ زايد و٦ أكتوبر. ابدأ بتقييم مجاني ١٥ دقيقة مع الكاونسلر سما.",
    url: "https://www.samawellnesstherapy.com/ar/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "خدمات علاج نفسي واستشارات زوجية في نيو جيزة | سما ويلنس",
    description: "علاج نفسي فردي وزوجي وللأطفال والمراهقين وطب نفسي في عيادتنا بنيو جيزة، قريبة من الشيخ زايد و٦ أكتوبر. ابدأ بتقييم مجاني ١٥ دقيقة مع الكاونسلر سما.",
  },
};
import ServicesIntroSplitAr from "@/components/ar/ServicesIntroSplitAr";
import ServicesAr from "@/components/ar/ServicesAr";
import WhatWeTreatAr from "@/components/ar/WhatWeTreatAr";
import LocalSeoServicesAr from "@/components/ar/LocalSeoServicesAr";
import ProcessAr from "@/components/ar/ProcessAr";
import WhoIsThisForGridAr from "@/components/ar/WhoIsThisForGridAr";
import TestimonialsServicesAr from "@/components/ar/TestimonialsServicesAr";
import ServicesFAQAr from "@/components/ar/ServicesFAQAr";
import MidCTAAr from "@/components/ar/MidCTAAr";
import FinalCTAAr from "@/components/ar/FinalCTAAr";

const servicesFaqJsonLdAr = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "فين أقرب معالج نفسي للشيخ زايد؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "عيادتنا في نيو جيزة (ميدى تاون - B1 - C031) هي الأقرب لأهالي الشيخ زايد. مفيش لينا فرع في الشيخ زايد، والجلسات الحضورية بتتم في نيو جيزة.",
      },
    },
    {
      "@type": "Question",
      name: "هل العيادة في نيو جيزة؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "أيوه، عيادتنا في ميدى تاون - B1 - C031، نيو جيزة، ٦ أكتوبر، محافظة الجيزة 12588.",
      },
    },
    {
      "@type": "Question",
      name: "فيه معالج نفسي قريب لأهالي ٦ أكتوبر؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "عيادتنا بنيو جيزة قريبة من ٦ أكتوبر. بنقدّم علاج فردي واستشارات زوجية وجلسات جماعية مع أخصائيين نفسيين مرخصين، ومعانا طبيبة نفسية لو محتاج علاج دوائي.",
      },
    },
    {
      "@type": "Question",
      name: "هل بتقدموا استشارات زوجية؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "أيوه. عندنا استشارية متخصصة في العلاقات الزوجية، وكمان استشارات للمقبلين على الزواج. البداية بتقييم مجاني ١٥ دقيقة.",
      },
    },
    {
      "@type": "Question",
      name: "إزاي أحجز؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "تواصل معانا على واتساب (+20 113 094 6556). بنبدأ بمكالمة تقييم مجانية ١٥ دقيقة مع الكاونسلر سما، وبعدها بتختارلك المعالج المناسب.",
      },
    },
    {
      "@type": "Question",
      name: "هل في جلسات أونلاين؟",
      acceptedAnswer: {
        "@type": "Answer",
        text: "الجلسات حضورية في عيادتنا بنيو جيزة، قريبة من الشيخ زايد و٦ أكتوبر، ومتاحة كمان أونلاين.",
      },
    },
  ],
};

export default function ServicesPageAr() {
  return (
    <>
      <script
        id="services-faq-jsonld-ar"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesFaqJsonLdAr) }}
      />
      <PageHeroAr eyebrow="ما نقدمه" title="خدماتنا" />
      <ScrollReveal>
        <ServicesIntroSplitAr />
      </ScrollReveal>
      <ScrollReveal>
        <ServicesAr />
      </ScrollReveal>
      <ScrollReveal>
        <WhatWeTreatAr />
      </ScrollReveal>
      <ScrollReveal>
        <LocalSeoServicesAr />
      </ScrollReveal>
      <MidCTAAr />
      <ScrollReveal>
        <ProcessAr />
      </ScrollReveal>
      <ScrollReveal>
        <WhoIsThisForGridAr />
      </ScrollReveal>
      <ScrollReveal>
        <TestimonialsServicesAr />
      </ScrollReveal>
      <ScrollReveal>
        <ServicesFAQAr />
      </ScrollReveal>
      <ScrollReveal>
        <FinalCTAAr />
      </ScrollReveal>
    </>
  );
}
