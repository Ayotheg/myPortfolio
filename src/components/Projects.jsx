import { useId, useRef, useState } from "react";
import { allProjectsLink, projects } from "../data/content.js";
import { useMediaQuery } from "../hooks/useMediaQuery.js";
import { Link, TextLink } from "./Link.jsx";
import { LivePreview } from "./LivePreview.jsx";
import { ProjectInsights } from "./ProjectInsights.jsx";
import { Section } from "./Section.jsx";

const PREVIEW_W = 280;
const OFFSET = 20;
const INITIAL_VISIBLE = 4;

export function Projects() {
  // Featured first; otherwise keep the order from content.js (sort is stable).
  const list = projects
    .filter((p) => p.title)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  // Optional `image` (when no live preview): floating preview on hover (desktop), inline on touch.
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const [preview, setPreview] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [hasExpanded, setHasExpanded] = useState(false);
  const moreId = useId();
  const previewRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  const place = (el) => {
    previewRef.current = el;
    if (!el) return;
    const { x, y } = pos.current;
    const flip = x + OFFSET + PREVIEW_W > window.innerWidth;
    const left = flip ? x - OFFSET - PREVIEW_W : x + OFFSET;
    el.style.transform = `translate(${left}px, ${y + OFFSET}px)`;
  };

  const movePreview = (e) => {
    pos.current = { x: e.clientX, y: e.clientY };
    place(previewRef.current);
  };

  if (!list.length) return null;

  const primary = list.slice(0, INITIAL_VISIBLE);
  const extra = list.slice(INITIAL_VISIBLE);

  const toggleMore = () => {
    setHasExpanded(true);
    setShowAll((open) => !open);
  };

  const renderProject = (p, i, mountPreview = true) => {
    const hasStaticImage = Boolean(p.image && !p.live);
    const hoverProps =
      canHover && hasStaticImage
        ? {
            onMouseEnter: (e) => {
              pos.current = { x: e.clientX, y: e.clientY };
              setPreview(p);
            },
            onMouseMove: movePreview,
            onMouseLeave: () => setPreview(null),
          }
        : {};
    const stack = (p.stack || []).filter(Boolean);
    const isFeatured = Boolean(p.featured);

    return (
      <li
        key={p.title}
        className="flex items-start gap-4 border-b border-hairline py-6"
        {...hoverProps}
      >
        <span className="w-6 shrink-0 pt-[3px] text-[12px] text-muted tabular-nums">
          {String(i + 1).padStart(2, "0")}
        </span>

        {isFeatured ? (
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="m-0 text-[15px] font-medium">{p.title}</h3>
              <div className="flex shrink-0 gap-3 text-[14px]">
                {p.live && (
                  <Link
                    href={p.live}
                    className="text-muted no-underline"
                    aria-label={`${p.title}, live site`}
                  >
                    Live ↗
                  </Link>
                )}
              </div>
            </div>
            {p.description && <p className="m-0 text-muted">{p.description}</p>}
            {stack.length > 0 && (
              <p className="m-0 mt-1 text-[12px] text-muted">{stack.join(" · ")}</p>
            )}
            {p.live && mountPreview && (
              <LivePreview
                href={p.live}
                title={p.title}
                variant="featured"
                mode={p.previewMode}
              />
            )}
            {p.insights && <ProjectInsights {...p.insights} />}
          </div>
        ) : (
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-5">
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="m-0 text-[15px] font-medium">{p.title}</h3>
                <div className="flex shrink-0 gap-3 text-[14px]">
                  {p.live && (
                    <Link
                      href={p.live}
                      className="text-muted no-underline"
                      aria-label={`${p.title}, live site`}
                    >
                      Live ↗
                    </Link>
                  )}
                </div>
              </div>
              {p.description && <p className="m-0 text-muted">{p.description}</p>}
              {stack.length > 0 && (
                <p className="m-0 mt-1 text-[12px] text-muted">{stack.join(" · ")}</p>
              )}
              {p.insights && <ProjectInsights {...p.insights} />}
              {!canHover && hasStaticImage && (
                <img
                  src={p.image}
                  alt={`${p.title} preview`}
                  loading="lazy"
                  className="mt-3 w-full"
                />
              )}
            </div>

            {p.live && mountPreview && (
              <LivePreview
                href={p.live}
                title={p.title}
                variant="compact"
                mode={p.previewMode}
              />
            )}
          </div>
        )}
      </li>
    );
  };

  return (
    <Section id="work" title="Selected work">
      <ul className="m-0 list-none border-t border-hairline p-0">
        {primary.map((p, i) => renderProject(p, i, true))}
      </ul>

      {extra.length > 0 && (
        <div
          id={moreId}
          inert={!showAll}
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none ${
            showAll ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <ul className="m-0 list-none p-0">
              {extra.map((p, i) => renderProject(p, i + INITIAL_VISIBLE, hasExpanded))}
            </ul>
          </div>
        </div>
      )}

      {(extra.length > 0 || allProjectsLink.href) && (
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4">
          {extra.length > 0 && (
            <button
              type="button"
              onClick={toggleMore}
              aria-expanded={showAll}
              aria-controls={moreId}
              className="group inline-flex cursor-pointer items-baseline gap-1 border-0 bg-transparent p-0 font-[inherit] text-[14px] text-ink"
            >
              <span className="underline decoration-underline underline-offset-3 group-hover:decoration-ink">
                {showAll ? "Show fewer" : `Show ${extra.length} more projects`}
              </span>
              <span
                aria-hidden="true"
                className={`inline-block transition-transform duration-300 ${showAll ? "rotate-180" : ""}`}
              >
                ↓
              </span>
            </button>
          )}
          {allProjectsLink.href && (
            <TextLink href={allProjectsLink.href} className="text-[14px]">
              {allProjectsLink.label}
            </TextLink>
          )}
        </div>
      )}

      {canHover && preview && (
        <img
          ref={place}
          src={preview.image}
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-50"
          style={{ width: PREVIEW_W }}
        />
      )}
    </Section>
  );
}
