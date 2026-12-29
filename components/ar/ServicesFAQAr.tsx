/* الأسئلة الشائعة — صفحة الخدمات (عربي)
   Reuses .local-seo-ar / .local-seo-ar__inner (layout) and
   .services-section__heading / .services-intro-split__desc (typography)
   already defined for this page — no new CSS needed. */

const faqItems = [
  {
    q: "فين أقرب معالج نفسي للشيخ زايد؟",
    a: "عيادتنا في نيو جيزة (ميدى تاون - B1 - C031) هي الأقرب لأهالي الشيخ زايد. مفيش لينا فرع في الشيخ زايد، والجلسات الحضورية بتتم في نيو جيزة.",
  },
  {
    q: "هل العيادة في نيو جيزة؟",
    a: "أيوه، عيادتنا في ميدى تاون - B1 - C031، نيو جيزة، ٦ أكتوبر، محافظة الجيزة 12588.",
  },
  {
    q: "فيه معالج نفسي قريب لأهالي ٦ أكتوبر؟",
    a: "عيادتنا بنيو جيزة قريبة من ٦ أكتوبر. بنقدّم علاج فردي واستشارات زوجية وجلسات جماعية مع أخصائيين نفسيين مرخصين، ومعانا طبيبة نفسية لو محتاج علاج دوائي.",
  },
  {
    q: "هل بتقدموا استشارات زوجية؟",
    a: "أيوه. عندنا استشارية متخصصة في العلاقات الزوجية، وكمان استشارات للمقبلين على الزواج. البداية بتقييم مجاني ١٥ دقيقة.",
  },
  {
    q: "إزاي أحجز؟",
    a: "تواصل معانا على واتساب (+20 113 094 6556). بنبدأ بمكالمة تقييم مجانية ١٥ دقيقة مع الكاونسلر سما، وبعدها بتختارلك المعالج المناسب.",
  },
  {
    q: "هل في جلسات أونلاين؟",
    a: "الجلسات حضورية في عيادتنا بنيو جيزة، قريبة من الشيخ زايد و٦ أكتوبر، ومتاحة كمان أونلاين.",
  },
];

export default function ServicesFAQAr() {
  return (
    <section className="local-seo-ar" aria-label="أسئلة شائعة">
      <div className="local-seo-ar__inner">
        <h2 className="services-section__heading">أسئلة شائعة</h2>
        {faqItems.map((item) => (
          <div className="local-seo-ar__block" key={item.q}>
            <h3 className="local-seo-ar__heading">{item.q}</h3>
            <p className="services-intro-split__desc">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
