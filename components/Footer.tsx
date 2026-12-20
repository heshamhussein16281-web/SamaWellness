"use client";
import Image from "next/image";
import { logLeadClick } from "@/lib/leadCode";
import { useIsFridayCairo } from "@/lib/hooks/useIsFridayCairo";

export default function Footer() {
  const isFriday = useIsFridayCairo();
  return (
    <>
      {/* Subtle separator — replaces marquee */}
      <div className="footer-separator"></div>

      {/* Slim band footer — linen background */}
      <footer className="site-footer">
        <div className="footer__band">

          <a href="/" className="footer__brand">
            <Image src="/logo-v3.webp" alt="Sama Wellness Therapy" width={260} height={260} sizes="260px" className="footer__logo" />
            <span className="footer__brand-name">Sama Wellness Therapy</span>
          </a>

          {/* Tagline */}
          <p className="footer__tagline">Your Journey to Healing</p>

          {/* Address */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=Meditown+B1+C031+New+Giza+6th+of+October+Giza+Governorate+12588"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__address"
          >
            Meditown - B1 - C031, New Giza, 6th of October, Giza Governorate 12588
          </a>

          {/* Contact info — email, phone, Instagram */}
          <div className="footer__contact">
            <a href="mailto:info@samawellnesstherapy.com" className="footer__contact-link">
              info@samawellnesstherapy.com
            </a>
            {!isFriday && (
              <>
                <span className="footer__contact-divider" aria-hidden="true">·</span>
                <a href="tel:+201130946556" className="footer__contact-link" onClick={() => logLeadClick("call")}>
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
              © {new Date().getFullYear()} Sama Wellness Therapy. All rights reserved.
            </p>
            <span className="footer__contact-divider" aria-hidden="true">·</span>
            <a href="/privacy" className="footer__bottom-link">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </>
  );
}
