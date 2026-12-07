import { useEffect, useState } from "react";
import { Reveal } from "./Reveal.jsx";

function formatTime(date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("hour")}:${get("minute")}${get("dayPeriod").toLowerCase()}`;
}

/**
 * Shows the visitor's local time. It is only rendered after load, so the
 * prerendered page never shows a stale build-time clock. Ticks exactly on each
 * minute change, and resyncs when the tab becomes visible again.
 */
export function Footer() {
  const [now, setNow] = useState(null);

  useEffect(() => {
    let timer;
    const tick = () => {
      const d = new Date();
      setNow(d);
      // Next update right as the minute rolls over.
      timer = setTimeout(tick, 60_000 - (d.getSeconds() * 1000 + d.getMilliseconds()) + 50);
    };
    const resync = () => {
      if (document.visibilityState === "visible") {
        clearTimeout(timer);
        tick();
      }
    };
    tick();
    document.addEventListener("visibilitychange", resync);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", resync);
    };
  }, []);

  const time = now ? formatTime(now) : "";

  return (
    <Reveal
      as="footer"
      className="mt-20 flex flex-col gap-1 border-t border-hairline pt-6 text-[12px] text-muted"
    >
      <span className={`transition-opacity duration-500 ${now ? "opacity-100" : "opacity-0"}`}>
        {time}
      </span>
    </Reveal>
  );
}
