import { useEffect, useRef, useState } from "react";
import { education } from "../data/content.js";
import { Section } from "./Section.jsx";

export function Education() {
  const items = education.filter((e) => e.school || e.stage);
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);

  // Scroll-position check with getBoundingClientRect (not IntersectionObserver
  // alone), so it still reveals if the visitor jumps past the section.
  useEffect(() => {
    if (revealed) return;
    const check = () => {
      const el = ref.current;
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.85) {
        setRevealed(true);
      }
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [revealed]);

  if (!items.length) return null;

  return (
    <Section id="education" title="Education">
      <div ref={ref} className={`relative ml-1 ${revealed ? "is-revealed" : ""}`}>
        <span
          aria-hidden="true"
          className="timeline-line absolute top-2 bottom-2 left-0 w-px bg-ink"
        />
        <ol className="m-0 list-none p-0">
          {items.map((e, i) => {
            const current = i === items.length - 1;
            return (
              <li
                key={`${e.stage}-${e.school}`}
                className={`timeline-item relative pl-8 ${current ? "" : "pb-8"}`}
                style={{ "--i": i }}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-[7px] -left-1 box-border size-[9px] rounded-[50%] border border-ink ${current ? "bg-ink" : "bg-paper"}`}
                />
                {(e.stage || e.years) && (
                  <div className="flex items-baseline justify-between gap-4">
                    {e.stage && (
                      <p className="m-0 text-[12px] tracking-[0.06em] text-muted uppercase">
                        {e.stage}
                      </p>
                    )}
                    {e.years && (
                      <p className="m-0 text-[12px] text-muted tabular-nums">{e.years}</p>
                    )}
                  </div>
                )}
                {e.school && <p className="m-0 mt-1 font-medium">{e.school}</p>}
                {e.detail && <p className="m-0 text-muted">{e.detail}</p>}
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
