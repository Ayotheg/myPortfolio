import { heroLinks, intro, resume, site } from "../data/content.js";
import { TextLink } from "./Link.jsx";

function Bunny() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex flex-col whitespace-pre font-mono text-[10px] leading-[1.1] text-muted"
    >
      <span className="ayo-ears"> /) /)</span>
      <span>
        ( <span className="ayo-eye">•</span> <span className="ayo-eye">•</span>)
      </span>
    </span>
  );
}

function Circled({ children }) {
  return (
    <span className="relative inline-block whitespace-nowrap text-ink">
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 120 40"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -top-[9px] -left-[10px] h-[calc(100%+18px)] w-[calc(100%+20px)] overflow-visible"
      >
        <path
          className="ayo-circle"
          pathLength="1"
          d="M10 23 C 12 9, 62 3, 108 10 C 122 14, 119 32, 80 36 C 40 40, 5 34, 6 22 C 7 13, 24 7, 44 6"
          fill="none"
          stroke="#e5484d"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

/** Renders a paragraph, turning {word} into a circled word. */
function RichText({ text }) {
  return text
    .split(/(\{[^}]+\})/)
    .map((part, i) =>
      part.startsWith("{") && part.endsWith("}") ? (
        <Circled key={i}>{part.slice(1, -1)}</Circled>
      ) : (
        part
      ),
    );
}

export function Hero() {
  const [lead, ...rest] = intro.paragraphs.filter(Boolean);
  const subtitle = [site.role, site.location].filter(Boolean).join(" · ");
  const links = heroLinks.filter((l) => l.label && l.href);

  return (
    <>
      <header className="flex flex-col gap-0.5">
        <div className="flex items-center gap-2.5">
          <h1 className="m-0 text-[22px] font-medium tracking-[-0.01em]">
            Hi, I’m {site.name}.
          </h1>
          <Bunny />
        </div>
        {subtitle && <p className="m-0 text-muted">{subtitle}</p>}
      </header>

      {lead && (
        <div className="mt-8 flex flex-col gap-4">
          <p className="m-0 text-[17px] leading-[1.65]">
            <RichText text={lead} />
          </p>
          {rest.map((p) => (
            <p key={p} className="m-0 text-muted">
              <RichText text={p} />
            </p>
          ))}
        </div>
      )}

      {(links.length > 0 || resume?.href) && (
        <nav aria-label="Links" className="mt-6 flex flex-wrap gap-x-4 gap-y-1">
          {links.map((l) => (
            <TextLink key={l.label} href={l.href} className="text-[14px]">
              {l.label}
            </TextLink>
          ))}
          {resume?.href && (
            <TextLink
              href={resume.href}
              target="_blank"
              rel="noreferrer"
              className="text-[14px]"
            >
              {resume.label}
            </TextLink>
          )}
        </nav>
      )}
    </>
  );
}
