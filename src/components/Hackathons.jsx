import { hackathons } from "../data/content.js";
import { Section } from "./Section.jsx";

export function Hackathons() {
  const items = hackathons.filter((h) => h.event);
  if (!items.length) return null;

  return (
    <Section id="hackathons" title="Hackathons">
      <ul className="m-0 list-none border-t border-hairline p-0">
        {items.map((item) => (
          <li
            key={`${item.event}-${item.year || ""}`}
            className="flex items-baseline justify-between gap-4 border-b border-hairline py-4"
          >
            <div className="min-w-0">
              <span className="font-medium text-ink">{item.event}</span>
              {item.note && <span className="text-muted"> · {item.note}</span>}
            </div>
            {item.year && (
              <span className="shrink-0 text-[12px] text-muted tabular-nums">{item.year}</span>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
