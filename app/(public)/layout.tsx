import type { Metadata, Viewport } from "next";
import NavbarMultiPage from "@/components/NavbarMultiPage";
import Footer from "@/components/Footer";
import ContactButton from "@/components/ContactButton";
import SourceTagCapture from "@/components/SourceTagCapture";
import RootHtmlShell from "@/components/RootHtmlShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.samawellnesstherapy.com"),
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  title: "Therapist in New Giza, near Sheikh Zayed | Sama Wellness",
  description: "Licensed psychologists and therapists in New Giza, near Sheikh Zayed, with a psychiatrist when medication is needed. Free 15-minute assessment with Counselor Sama.",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      ar: "/ar",
      "x-default": "/",
    },
  },
  openGraph: {
    title: "Therapist in New Giza, near Sheikh Zayed | Sama Wellness",
    description: "Licensed psychologists and therapists in New Giza, near Sheikh Zayed, with a psychiatrist when medication is needed. Free 15-minute assessment with Counselor Sama.",
    url: "https://www.samawellnesstherapy.com",
    siteName: "Sama Wellness Therapy",
    locale: "en_EG",
    type: "website",
    images: [
      {
        url: "https://www.samawellnesstherapy.com/room.jpg",
        width: 1200,
        height: 630,
        alt: "Sama Wellness Therapy — therapy room in New Giza, near Sheikh Zayed, Cairo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Therapist in New Giza, near Sheikh Zayed | Sama Wellness",
    description: "Licensed psychologists and therapists in New Giza, near Sheikh Zayed, with a psychiatrist when medication is needed. Free 15-minute assessment with Counselor Sama.",
    images: ["https://www.samawellnesstherapy.com/room.jpg"],
  },
  other: {
    'facebook-domain-verification': 'bq5lk7pmejyijqs9tvokifgdhf9u2c',
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "name": "Sama Wellness Therapy",
  "description": "Individual, couples & group therapy in New Giza, near Sheikh Zayed, Cairo. Licensed therapists personally matched to your needs.",
  "url": "https://www.samawellnesstherapy.com",
  "logo": "https://www.samawellnesstherapy.com/logo-hero.png",
  "image": "https://www.samawellnesstherapy.com/room.jpg",
  "telephone": "+201130946556",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Meditown - B1 - C031, New Giza",
    "addressLocality": "6th of October",
    "addressRegion": "Giza Governorate",
    "postalCode": "12588",
    "addressCountry": "EG"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 29.9897686,
    "longitude": 31.0658705
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"],
    "opens": "10:00",
    "closes": "22:00"
  }],
  "medicalSpecialty": [
    "Psychiatry",
    "CounselingPsychology"
  ],
  "availableService": [
    { "@type": "MedicalTherapy", "name": "Individual Therapy" },
    { "@type": "MedicalTherapy", "name": "Individual Therapy (Online)" },
    { "@type": "MedicalTherapy", "name": "Couples Therapy" },
    { "@type": "MedicalTherapy", "name": "Couples Therapy (Online)" },
    { "@type": "MedicalTherapy", "name": "Group Therapy" },
    { "@type": "MedicalTherapy", "name": "Group Therapy (Online)" }
  ],
  "areaServed": [
    { "@type": "Country", "name": "Egypt" },
    { "@type": "Country", "name": "Saudi Arabia" }
  ],
  "founder": {
    "@type": "Person",
    "name": "Sama Eissa",
    "jobTitle": "Clinical Director"
  },
  "numberOfEmployees": {
    "@type": "QuantitativeValue",
    "value": 9
  },
  "priceRange": "$$"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootHtmlShell lang="en">
      <script
        id="json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SourceTagCapture />
      <NavbarMultiPage />
      <main>{children}</main>
      <Footer />
      <ContactButton />
    </RootHtmlShell>
  );
}
