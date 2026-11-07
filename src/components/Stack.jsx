import { stack } from "../data/content.js";
import { Section } from "./Section.jsx";

function Item({ item }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5 px-6 text-[14px]">
      {item.icon?.path && (
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="fill-ink">
          <path d={item.icon.path} />
        </svg>
      )}
      <span>{item.name}</span>
    </div>
  );
}

export function Stack() {
  const items = stack.filter((s) => s.name);
  if (!items.length) return null;

  return (
    <Section id="stack" title="Stack">
      {/* Screen readers get a plain list; the moving marquee is decorative. */}
      <ul className="sr-only">
        {items.map((s) => (
          <li key={s.name}>{s.name}</li>
        ))}
      </ul>
      <div className="ayo-marquee -mx-6 overflow-hidden py-3">
        <div className="ayo-track flex w-max" aria-hidden="true">
          {[...items, ...items].map((s, i) => (
            <Item key={`${s.name}-${i}`} item={s} />
          ))}
        </div>
      </div>
    </Section>
  );
}
