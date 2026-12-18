"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { appendLeadCode, appendLeadCodeSync, getOrCreateLeadCode, getResolvedLeadCode, lockLeadCode, logLeadClick, pageLanguage } from "@/lib/leadCode";
import { validatePhone, PHONE_ERROR_EN } from "@/lib/phone";
import { useIsFridayCairo } from "@/lib/hooks/useIsFridayCairo";

const WA_TEXT_DEFAULT = "I%27d%20like%20to%20book%20an%20assessment";
const WA_BASE = "https://api.whatsapp.com/send?phone=201130946556&text=";

function getSamaLead(): { ts: number; src: string } | null {
  try {
    const raw = localStorage.getItem("sama_lead");
    if (!raw) return null;
    const data = JSON.parse(raw);
    if (Date.now() - data.ts > 3 * 24 * 60 * 60 * 1000) {
      localStorage.removeItem("sama_lead");
      return null;
    }
    return data;
  } catch { return null; }
}

function setSamaLead(src: "form" | "wa") {
  try { localStorage.setItem("sama_lead", JSON.stringify({ ts: Date.now(), src })); } catch {}
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [note, setNote] = useState("");
  const [sessionFormat, setSessionFormat] = useState<"in-person" | "online" | "either">("either");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "duplicate">("idle");
  const [dupSrc, setDupSrc] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [waHref, setWaHref] = useState(WA_BASE + WA_TEXT_DEFAULT);
  const nameRef = useRef<HTMLInputElement>(null);
  const isFriday = useIsFridayCairo();

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const encoded = await appendLeadCode(WA_TEXT_DEFAULT);
      if (!cancelled) setWaHref(WA_BASE + encoded);
    })();
    return () => { cancelled = true; };
  }, []);

  // Lead code must never delay opening WhatsApp (mobile popup blockers
  // block window.open after any awaited gap). If the background fetch
  // hasn't resolved yet, commit a fallback synchronously and open with
  // it directly instead of relying on the (still-default) waHref state.
  const handleWaClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const resolved = getResolvedLeadCode();
    if (!resolved) {
      e.preventDefault();
      window.open(WA_BASE + appendLeadCodeSync(WA_TEXT_DEFAULT), "_blank", "noopener,noreferrer");
      logLeadClick("whatsapp");
      return;
    }
    logLeadClick("whatsapp", resolved);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const lead = getSamaLead();
      if (lead) {
        setDupSrc(lead.src);
        setStatus("duplicate");
      } else {
        setTimeout(() => nameRef.current?.focus(), 350);
      }
      window.history.pushState({}, "", `${window.location.pathname}?book=open`);
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const resetAndClose = useCallback(() => {
    setName("");
    setPhone("");
    setPreferredTime("");
    setNote("");
    setSessionFormat("either");
    setStatus("idle");
    setDupSrc(null);
    setPhoneError(null);
    window.history.pushState({}, "", window.location.pathname);
    onClose();
  }, [onClose]);

  const handlePhoneBlur = () => {
    if (!phone) return; // let the "required" attribute handle the empty case
    setPhoneError(validatePhone(phone).valid ? null : PHONE_ERROR_EN);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") resetAndClose(); };
    if (isOpen) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, resetAndClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const phoneCheck = validatePhone(phone);
    if (!phoneCheck.valid) {
      setPhoneError(PHONE_ERROR_EN);
      return;
    }
    setPhoneError(null);
    setStatus("sending");

    try {
      const { code, gclid, landingPage } = await getOrCreateLeadCode();
      lockLeadCode();
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone: phoneCheck.normalized,
          preferred_time: preferredTime || null,
          session_format: sessionFormat,
          note: note || null,
          source: "booking_modal",
          code,
          gclid,
          landing_page: landingPage,
          page_language: pageLanguage(),
        }),
      });

      if (!res.ok) {
        const errBody = await res.json().catch(() => null);
        if (errBody?.error === "invalid_phone") {
          setPhoneError(PHONE_ERROR_EN);
          setStatus("idle");
          return;
        }
        throw new Error("Request failed");
      }
      const data = await res.json();
      setSamaLead("form");
      if (data?.duplicate) {
        setDupSrc("form");
        setStatus("duplicate");
        // Don't push ?book=success for a duplicate — avoids double-counting
        // a GA4/Google Ads conversion for the same lead.
      } else {
        setStatus("success");
        window.history.pushState({}, "", `${window.location.pathname}?book=success`);
      }
    } catch {
      setStatus("error");
    }
  };

  if (!isOpen) return null;

  return createPortal(
    <div className="booking-modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) resetAndClose(); }}>
      <div className="booking-modal">
        <button onClick={resetAndClose} className="booking-modal__close" aria-label="Close">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        {status === "duplicate" ? (
          <div className="booking-modal__success">
            <div className="booking-modal__success-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-olive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h2 className="booking-modal__heading">You&apos;ve Already Reached Out</h2>
            <p className="booking-modal__desc">
              {dupSrc === "form"
                ? "We've already received your request — our team will contact you shortly."
                : "You've already contacted us on WhatsApp — we'll reply to you there."}
            </p>
            {dupSrc === "wa" && (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="booking-modal__btn"
                style={{ textAlign: "center", textDecoration: "none", display: "block" }}
                onClick={handleWaClick}
              >
                Open WhatsApp
              </a>
            )}
            <button onClick={resetAndClose} className="booking-modal__btn booking-modal__btn--outline">
              Close
            </button>
          </div>
        ) : status === "success" ? (
          <div className="booking-modal__success">
            <div className="booking-modal__success-icon">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-olive)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h2 className="booking-modal__heading">We&apos;ll Be in Touch</h2>
            <p className="booking-modal__desc">
              Thank you — we&apos;ve received your request. Our team will contact you shortly.
            </p>
            <button onClick={resetAndClose} className="booking-modal__btn booking-modal__btn--outline">
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="booking-modal__heading">Book Your Free Assessment</h2>
            <p className="booking-modal__desc">
              Book a free 15-minute assessment with Counselor Sama so we can match you with the right therapist.
            </p>

            <form onSubmit={handleSubmit} className="booking-modal__form">
              <div className="booking-modal__field">
                <label htmlFor="booking-name" className="booking-modal__label">Name</label>
                <input
                  ref={nameRef}
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="booking-modal__input"
                />
              </div>

              <div className="booking-modal__field">
                <label htmlFor="booking-phone" className="booking-modal__label">Phone / WhatsApp</label>
                <input
                  id="booking-phone"
                  type="tel"
                  inputMode="tel"
                  required
                  value={phone}
                  onChange={(e) => { setPhone(e.target.value); if (phoneError) setPhoneError(null); }}
                  onBlur={handlePhoneBlur}
                  placeholder="e.g. 01130946556"
                  className="booking-modal__input"
                  aria-invalid={phoneError ? true : undefined}
                  aria-describedby={phoneError ? "booking-phone-error" : undefined}
                />
                {phoneError && (
                  <p id="booking-phone-error" className="booking-modal__field-error">{phoneError}</p>
                )}
              </div>

              <div className="booking-modal__field">
                <label htmlFor="booking-time" className="booking-modal__label">Preferred Time</label>
                <select
                  id="booking-time"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="booking-modal__select"
                >
                  <option value="">No preference</option>
                  <option value="morning">Morning (9 AM – 12 PM)</option>
                  <option value="afternoon">Afternoon (12 – 5 PM)</option>
                  <option value="evening">Evening (5 – 9 PM)</option>
                </select>
              </div>

              <div className="booking-modal__field">
                <label className="booking-modal__label">Session Format</label>
                <div className="booking-modal__format-group">
                  {(["in-person", "online", "either"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      className={`booking-modal__format-btn${sessionFormat === fmt ? " booking-modal__format-btn--active" : ""}`}
                      onClick={() => setSessionFormat(fmt)}
                    >
                      {fmt === "in-person" ? "In-Person" : fmt === "online" ? "Online" : "Either"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="booking-modal__field">
                <label htmlFor="booking-note" className="booking-modal__label">
                  Anything you&apos;d like us to know? <span className="booking-modal__optional">(optional)</span>
                </label>
                <textarea
                  id="booking-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Brief concern, preferred therapist gender, etc."
                  rows={2}
                  className="booking-modal__textarea"
                />
              </div>

              {status === "error" && (
                <p className="booking-modal__error">
                  Something went wrong. Please try again or message us on{" "}
                  <a href={waHref} target="_blank" rel="noopener noreferrer" onClick={handleWaClick}>
                    WhatsApp
                  </a>.
                </p>
              )}

              {isFriday && (
                <p className="booking-modal__friday-note">
                  We&apos;re closed on Fridays. We&apos;ll call you on Saturday morning. If it&apos;s urgent, message us on WhatsApp.
                </p>
              )}

              <div className="booking-modal__btn-group">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="booking-modal__btn"
                >
                  {status === "sending" ? "Sending…" : "Book Assessment"}
                </button>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="booking-modal__btn booking-modal__btn--outline"
                  style={{ textAlign: "center", textDecoration: "none" }}
                  onClick={(e) => { handleWaClick(e); setSamaLead("wa"); setTimeout(resetAndClose, 300); }}
                >
                  Message on WhatsApp
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body
  );
}
