import { stack } from "../data/content";

function Item({ name, icon }) {
  return (
    <div className="flex shrink-0 items-center gap-2 px-5 text-sm text-ink">
      {icon && (
        <img
          src={`https://cdn.simpleicons.org/${icon}/0a0a0a`}
          alt=""
          width="16"
          height="16"
          loading="lazy"
          className="h-4 w-4"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      )}
      <span>{name}</span>
    </div>
  );
}

export default function Marquee() {
  // Rendered twice so the loop is seamless (track moves -50%).
  return (
    <div className="marquee py-2" aria-label={stack.map((s) => s.name).join(", ")}>
      <div className="marquee-track" aria-hidden="true">
        {[...stack, ...stack].map((s, i) => (
          <Item key={i} {...s} />
        ))}
      </div>
    </div>
  );
}
