/* Privacy Policy — simple text page
   Navbar + Footer + ContactButton provided by (public)/layout.tsx */
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy | Sama Wellness Therapy",
  description: "How Sama Wellness Therapy collects and uses information through this website.",
  alternates: {
    canonical: "/privacy",
    languages: { en: "/privacy", ar: "/ar/privacy", "x-default": "/privacy" },
  },
  openGraph: {
    title: "Privacy Policy | Sama Wellness Therapy",
    description: "How Sama Wellness Therapy collects and uses information through this website.",
    url: "https://www.samawellnesstherapy.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <div className="legal-page">
        <p className="legal-page__meta">Last updated: [DATE OF MERGE]</p>

        <p className="legal-page__intro">
          Sama Wellness Therapy (&quot;we&quot;) runs this website. This page explains what information we collect through the website and how we use it.
        </p>

        <div className="legal-page__section">
          <h2>What we collect</h2>
          <ul>
            <li>When you fill in the booking form: your name, phone number, preferred time, preferred session type and any note you choose to add.</li>
            <li>When you tap WhatsApp, Call or Book on the website: the time of the tap, the page, and a reference code linked to the ad you came from (if any).</li>
            <li>Anonymous usage data through Google Analytics, Google Ads, Google Tag Manager and Microsoft Clarity (for example pages visited and device type), using cookies or similar technologies.</li>
          </ul>
        </div>

        <div className="legal-page__section">
          <h2>How we use it</h2>
          <ul>
            <li>To contact you about your free 15-minute assessment and booking.</li>
            <li>To understand which pages and ads help people reach us, and to improve the website.</li>
          </ul>
        </div>

        <div className="legal-page__section">
          <p>
            We do not sell your information. We share it only with the service providers that run the website and these tools (such as Google, Microsoft and our hosting provider), and only for the purposes above.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>Your therapy sessions</h2>
          <p>
            Everything you share in sessions is confidential and is handled under professional ethics. It is never collected through this website.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>How long we keep it</h2>
          <p>
            Booking-form details are kept for [RETENTION PERIOD — Hesham to confirm] and then deleted.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>Your choices</h2>
          <p>
            You can ask us to see, correct or delete the information you sent through the website by emailing info@samawellnesstherapy.com.
          </p>
        </div>

        <div className="legal-page__section">
          <h2>Contact</h2>
          <p>
            Sama Wellness Therapy, Medi-Town B1 – C031, New Giza, 6th of October, Giza 12588 · info@samawellnesstherapy.com · +20 113 094 6556
          </p>
        </div>
      </div>
    </>
  );
}
