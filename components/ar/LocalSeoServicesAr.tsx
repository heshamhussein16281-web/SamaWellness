/* محتوى محلي لصفحة الخدمات (عربي) — نيو جيزة، الشيخ زايد، ٦ أكتوبر، استشارات زوجية، أونلاين
   Paragraph style reuses the page's existing .services-intro-split__desc.
   Headings use a smaller sub-heading size (.local-seo-ar__heading) — same
   font/color as the page's h2s, scaled down so each fits one line on mobile. */
"use client";

import { useState } from "react";
import BookingModalAr from "./BookingModalAr";

export default function LocalSeoServicesAr() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <section className="local-seo-ar" aria-label="دكتور نفسي في نيو جيزة والمناطق القريبة">
      <div className="local-seo-ar__inner">
        <div className="local-seo-ar__block">
          <h2 className="local-seo-ar__heading">دكتور نفسي في نيو جيزة</h2>
          <p className="services-intro-split__desc">
            عيادتنا في ميدى تاون، نيو جيزة. بتقابل معالجين مرخصين في مكان هادي مصمم عشان تحس بالراحة.
            بنبدأ بتقييم مجاني ١٥ دقيقة، وبنختارلك بعده المعالج المناسب لحالتك.
          </p>
          <p className="services-intro-split__desc">
            <a className="local-seo-ar__link" href="/ar/blog/cbt-therapy-explained">اعرف أكتر عن العلاج المعرفي السلوكي</a>
          </p>
        </div>

        <div className="local-seo-ar__block" id="sheikh-zayed-psychologist">
          <h2 className="local-seo-ar__heading">دكتور نفسي قريب من الشيخ زايد</h2>
          <p className="services-intro-split__desc">
            لو ساكن في الشيخ زايد، فالعيادة في نيو جيزة هي أقرب مكان تقدر تاخد فيه جلساتك حضوريًا. مفيش
            لينا فرع في الشيخ زايد، والعنوان الوحيد هو نيو جيزة.
          </p>
        </div>

        <div className="local-seo-ar__block" id="october-6-therapist">
          <h2 className="local-seo-ar__heading">معالج نفسي لأهالي ٦ أكتوبر</h2>
          <p className="services-intro-split__desc">
            لو ساكن في ٦ أكتوبر، عيادتنا بنيو جيزة قريبة منك. بنقدّم علاج فردي واستشارات زوجية وجلسات
            جماعية مع معالجين مرخصين.
          </p>
        </div>

        <div className="local-seo-ar__block" id="couples-counseling">
          <h2 className="local-seo-ar__heading">استشاري علاقات زوجية في نيو جيزة</h2>
          <p className="services-intro-split__desc">
            نفس الخلاف بيتكرر، أو الكلام بينكم بقى صعب؟ في سما ويلنس بتقابلوا استشارية متخصصة في العلاقات
            الزوجية، في عيادتنا في نيو جيزة، قريب من الشيخ زايد و٦ أكتوبر.
          </p>
          <p className="services-intro-split__desc">الجلسات بتساعدكم في:</p>
          <ul className="local-seo-ar__list">
            <li>الخلافات المتكررة وصعوبة التواصل</li>
            <li>فقدان الثقة أو البعد العاطفي</li>
            <li>القرارات المصيرية في العلاقة</li>
            <li>الاستعداد للجواز وإدارة الخلاف من البداية</li>
          </ul>
          <p className="services-intro-split__desc">
            لو طرف واحد بس مستعد، ممكن يبدأ لوحده والتاني ينضم بعدين. وأول خطوة تقييم مجاني ١٥ دقيقة.
          </p>
          <p className="services-intro-split__desc">
            <button
              type="button"
              onClick={() => { setHasOpened(true); setIsModalOpen(true); }}
              className="local-seo-ar__btn"
            >
              احجزوا تقييم مجاني
            </button>
          </p>
          <p className="services-intro-split__desc">
            <a className="local-seo-ar__link" href="/ar/blog/gottman-method-couples-therapy-explained">اعرف أكتر عن منهج جوتمان</a>
            <br />
            <a className="local-seo-ar__link" href="/ar/blog/premarital-counseling-communication-conflict">الاستشارة قبل الزواج: التواصل وحل الخلافات</a>
          </p>
        </div>

        <div className="local-seo-ar__block">
          <h2 className="local-seo-ar__heading">علاج نفسي أونلاين</h2>
          <p className="services-intro-split__desc">
            الجلسات حضورية في عيادتنا بنيو جيزة، قريبة من الشيخ زايد و٦ أكتوبر، ومتاحة كمان أونلاين
            مع نفس المعالجين.
          </p>
        </div>
      </div>
      {hasOpened && <BookingModalAr isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </section>
  );
}
