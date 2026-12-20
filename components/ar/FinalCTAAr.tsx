"use client";
import { useState } from "react";
import dynamic from "next/dynamic";

const BookingModalAr = dynamic(() => import("./BookingModalAr"), { ssr: false });

export default function FinalCTAAr() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <>
      <section className="final-cta" aria-label="احجز تقييمك">
        <div className="final-cta__inner">
          <h2 className="final-cta__heading">مستعد تاخد الخطوة الأولى؟</h2>
          <p className="final-cta__desc">
            احجز تقييم مجاني ١٥ دقيقة وهنختارلك المعالج النفسي المناسب.
          </p>
          <button
            onClick={() => { setHasOpened(true); setIsModalOpen(true); }}
            className="final-cta__button"
          >
            احجز تقييمك
          </button>
        </div>
      </section>
      {hasOpened && <BookingModalAr isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
    </>
  );
}
