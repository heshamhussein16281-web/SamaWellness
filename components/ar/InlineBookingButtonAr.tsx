"use client";

import { useState } from "react";
import BookingModalAr from "./BookingModalAr";

/* Reusable inline booking-CTA button for mid-article placement in blog
   content (Action 44) — same BookingModalAr and open/close handler as
   every other assessment CTA on the site. Rendered by the blog-post
   renderMarkdown() when content contains the {{BOOKING_CTA_BUTTON}} marker. */
export default function InlineBookingButtonAr() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <p style={{ marginBottom: "20px" }}>
      <button
        type="button"
        onClick={() => { setHasOpened(true); setIsModalOpen(true); }}
        className="local-seo-ar__btn"
      >
        احجزوا تقييم مجاني
      </button>
      {hasOpened && <BookingModalAr isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </p>
  );
}
