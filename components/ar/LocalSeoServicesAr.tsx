/* محتوى محلي لصفحة الخدمات (عربي) — نيو جيزة، الشيخ زايد، ٦ أكتوبر، استشارات زوجية، أونلاين
   Paragraph style reuses the page's existing .services-intro-split__desc.
   Headings use a smaller sub-heading size (.local-seo-ar__heading) — same
   font/color as the page's h2s, scaled down so each fits one line on mobile. */

export default function LocalSeoServicesAr() {
  return (
    <section className="local-seo-ar" aria-label="دكتور نفسي في نيو جيزة والمناطق القريبة">
      <div className="local-seo-ar__inner">
        <div className="local-seo-ar__block">
          <h2 className="local-seo-ar__heading">دكتور نفسي في نيو جيزة</h2>
          <p className="services-intro-split__desc">
            عيادتنا في ميدتاون، نيو جيزة. بتقابل معالجين مرخصين في مكان هادي مصمم عشان تحس بالراحة.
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
          <h2 className="local-seo-ar__heading">استشارات زوجية</h2>
          <p className="services-intro-split__desc">
            جلسات للأزواج مع معالجين مرخصين: تواصل أحسن، وحل للخلافات المتكررة، وقرارات مصيرية مع بعض.
            وللمقبلين على الزواج في{" "}
            <a className="local-seo-ar__link" href="/ar/blog/premarital-counseling-communication-conflict">استشارات ما قبل الزواج</a>{" "}
            عشان تبدأوا بأساس واضح.
          </p>
          <p className="services-intro-split__desc">
            <a className="local-seo-ar__link" href="/ar/blog/gottman-method-couples-therapy-explained">اعرف أكتر عن منهج جوتمان</a>
          </p>
        </div>

        <div className="local-seo-ar__block">
          <h2 className="local-seo-ar__heading">علاج نفسي أونلاين</h2>
          <p className="services-intro-split__desc">
            الجلسات الحضورية هي الأساس في عيادتنا بنيو جيزة، وللعملاء اللي عايشين برا مصر، الجلسات متاحة
            أونلاين مع نفس المعالجين.
          </p>
        </div>
      </div>
    </section>
  );
}
