import { useEffect, useState } from "react";

const CHECK_INTERVAL_MS = 60_000;

function isFridayInCairo(): boolean {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Cairo",
    weekday: "short",
  }).format(new Date());
  return weekday === "Fri";
}

// Testing-only override via ?day=fri / ?day=sat — never honoured in production.
function getDayOverride(): "fri" | "sat" | null {
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === "production") return null;
  const day = new URLSearchParams(window.location.search).get("day");
  return day === "fri" || day === "sat" ? day : null;
}

// Returns true when it's currently Friday in Africa/Cairo, re-checked every
// minute so a tab left open across the Thursday→Friday midnight updates
// without a reload. Resolved client-side after mount (default: false) since
// pages may be statically generated or cached — a brief flash is expected.
export function useIsFridayCairo(): boolean {
  const [isFriday, setIsFriday] = useState(false);

  useEffect(() => {
    const check = () => {
      const override = getDayOverride();
      setIsFriday(override ? override === "fri" : isFridayInCairo());
    };
    check();
    const interval = setInterval(check, CHECK_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  return isFriday;
}
