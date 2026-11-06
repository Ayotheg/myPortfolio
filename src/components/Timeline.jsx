import { useEffect, useRef, useState } from "react";
import { education } from "../data/content";

export default function Timeline() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    // Reveal once the timeline reaches the lower part of the screen,
    // or if the user has already scrolled past it (e.g. jumped to the footer).
    const check = () => {
      if (ref.current && ref.current.getBoundingClientRect().top < window.innerHeight * 0.8) {
        setInView(true);
        window.removeEventListener("scroll", check);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  return (
    <ol ref={ref} className={`relative ml-1 ${inView ? "in-view" : ""}`}>
      {/* the string */}
      <span className="timeline-line absolute top-2 bottom-2 left-0 w-px bg-ink" aria-hidden="true" />

      {education.map((e, i) => (
        <li
          key={e.stage}
          className="timeline-item relative pb-8 pl-8 last:pb-0"
          style={{ transitionDelay: `${300 + i * 250}ms` }}
        >
          <span
            className={`absolute top-[7px] -left-[4px] h-[9px] w-[9px] rounded-full border border-ink ${
              i === education.length - 1 ? "bg-ink" : "bg-paper"
            }`}
            aria-hidden="true"
          />
          <div className="flex items-baseline justify-between gap-4">
            <p className="text-xs uppercase tracking-wider text-faint">{e.stage}</p>
            <p className="shrink-0 text-xs tabular-nums text-faint">{e.years}</p>
          </div>
          <p className="mt-1 font-medium">{e.school}</p>
          {e.detail && <p className="text-muted">{e.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
