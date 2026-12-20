/* سياسة الخصوصية — صفحة نصية بسيطة
   Navbar + Footer + ContactButton provided by ar/layout.tsx */
import type { Metadata } from "next";
import PageHeroAr from "@/components/ar/PageHeroAr";

export const metadata: Metadata = {
  title: "سياسة الخصوصية | سما ويلنس ثيرابي",
  description: "إزاي سما ويلنس ثيرابي بتجمع وتستخدم المعلومات من خلال الموقع ده.",
  alternates: {
    canonical: "/ar/privacy",
    languages: { ar: "/ar/privacy", en: "/privacy", "x-default": "/privacy" },
  },
  openGraph: {
    title: "سياسة الخصوصية | سما ويلنس ثيرابي",
    description: "إزاي سما ويلنس ثيرابي بتجمع وتستخدم المعلومات من خلال الموقع ده.",
    url: "https://www.samawellnesstherapy.com/ar/privacy",
  },
};

export default function PrivacyPageAr() {
  return (
    <>
      <PageHeroAr eyebrow="قانوني" title="سياسة الخصوصية" />
      <div className="legal-page">
        <p className="legal-page__meta">آخر تحديث: [DATE OF MERGE]</p>

        <p className="legal-page__intro">
          سما ويلنس ثيرابي بتدير الموقع ده. الصفحة دي بتوضح إيه المعلومات اللي بنجمعها من خلال الموقع وبنستخدمها إزاي.
        </p>

        <div className="legal-page__section">
          <h2>إيه اللي بنجمعه</h2>
          <ul>
            <li>لما تملا فورم الحجز: اسمك، رقم موبايلك، الوقت اللي يناسبك، نوع الجلسة، وأي ملاحظة تحب تكتبها.</li>
            <li>لما تدوس على واتساب أو اتصال أو احجز في الموقع: وقت الضغطة، الصفحة، وكود مرتبط بالإعلان اللي جيت منه (لو موجود).</li>
            <li>بيانات استخدام مجهولة الهوية من خلال Google Analytics وGoogle Ads وGoogle Tag Manager وMicrosoft Clarity (زي الصفحات اللي زرتها ونوع الجهاز)، باستخدام الكوكيز أو تقنيات مشابهة.</li>
          </ul>
        </div>

        <div className="legal-page__section">
          <h2>بنستخدمها في إيه</h2>
          <ul>
            <li>عشان نتواصل معاك بخصوص التقييم المجاني ١٥ دقيقة والحجز.</li>
            <li>عشان نفهم أنهي صفحات وإعلانات بتساعد الناس توصلنا، ونحسّن الموقع.</li>
          </ul>
        </div>

        <div className="legal-page__section">
          <p>
            مش بنبيع بياناتك. بنشاركها بس مع مقدمي الخدمات اللي بيشغّلوا الموقع والأدوات دي (زي Google وMicrosoft وشركة الاستضافة)، وللأغراض اللي فوق بس.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>جلساتك العلاجية</h2>
          <p>
            كل اللي بتشاركه في الجلسات سري ومحمي بأخلاقيات المهنة، ومش بيتجمع خالص من خلال الموقع.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>بنحتفظ بيها قد إيه</h2>
          <p>
            بيانات فورم الحجز بتتحفظ لمدة [مدة الاحتفاظ — يأكدها هشام] وبعدين بتتمسح.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>اختياراتك</h2>
          <p>
            تقدر تطلب تشوف أو تعدّل أو تمسح المعلومات اللي بعتها من خلال الموقع، عن طريق إيميل على info@samawellnesstherapy.com.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>للتواصل</h2>
          <p>
            سما ويلنس ثيرابي، ميدتاون B1 – C031، نيو جيزة، ٦ أكتوبر، الجيزة 12588 · info@samawellnesstherapy.com · ‎+20 113 094 6556
          </p>
        </div>
      </div>
    </>
  );
}
