"use client";
import Link from "next/link";
import Image from "next/image";
import { logLeadClick } from "@/lib/leadCode";
import { useIsFridayCairo } from "@/lib/hooks/useIsFridayCairo";

export default function FooterAr() {
  const isFriday = useIsFridayCairo();
  return (
    <>
      <div className="footer-separator"></div>
      <footer className="site-footer">
        <div className="footer__band">
          <Link href="/ar" className="footer__brand">
            <Image src="/logo-v3.webp" alt="سما ويلنس ثيرابي" width={260} height={260} sizes="260px" className="footer__logo" />
            <span className="footer__brand-name">Sama Wellness Therapy</span>
          </Link>
          <p className="footer__tagline">رحلتك نحو التعافي</p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Meditown+B1+C031+New+Giza+6th+of+October+Giza+Governorate+12588"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__address"
            dir="ltr"
          >
            ميدى تاون - B1 - C031، نيو جيزة، ٦ أكتوبر، محافظة الجيزة 12588
          </a>

          <div className="footer__contact">
            <a href="mailto:info@samawellnesstherapy.com" className="footer__contact-link">
              info@samawellnesstherapy.com
            </a>
            {!isFriday && (
              <>
                <span className="footer__contact-divider" aria-hidden="true">·</span>
                <a href="tel:+201130946556" className="footer__contact-link" dir="ltr" onClick={() => logLeadClick("call")}>
                  +20 113 094 6556
                </a>
              </>
            )}
            <span className="footer__contact-divider" aria-hidden="true">·</span>
            <a
              href="https://www.instagram.com/sama.wellness.therapy/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer__contact-link"
            >
              @sama.wellness.therapy
            </a>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="footer__bottom-inner">
            <p className="footer__copyright">
              © {new Date().getFullYear()} Sama Wellness Therapy. جميع الحقوق محفوظة.
            </p>
            <span className="footer__contact-divider" aria-hidden="true">·</span>
            <Link href="/ar/privacy" className="footer__bottom-link">سياسة الخصوصية</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
