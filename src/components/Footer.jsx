import { useEffect, useState } from "react";
import { site } from "../data/content.js";
import { Reveal } from "./Reveal.jsx";

function formatTime(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).formatToParts(date);
  const get = (type) => parts.find((p) => p.type === type)?.value ?? "";
  return `${get("hour")}:${get("minute")}${get("dayPeriod").toLowerCase()}`;
}

/** Live clock, e.g. "7:53pm in Lagos, Nigeria". Updates every 20s. */
export function Footer() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 20_000);
    return () => clearInterval(id);
  }, []);

  return (
    <Reveal
      as="footer"
      className="mt-20 flex flex-col gap-1 border-t border-hairline pt-6 text-[12px] text-muted"
    >
      {/* The prerendered time is from build time; it's replaced on load. */}
      <span suppressHydrationWarning>
        {`${formatTime(now, site.timezone)}${site.location ? ` in ${site.location}` : ""}`}
      </span>
    </Reveal>
  );
}
