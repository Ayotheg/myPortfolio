import { Fragment, useId, useState } from "react";

/**
 * Compact reach summary with a collapsible hairline breakdown.
 * Collapsed by default to keep the project list neat; reuses the same
 * 0fr → 1fr grid reveal pattern as QuickNote.
 */
export function ProjectInsights({ highlights = [], toggle = "Insights", period, rows = [] }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  const visibleHighlights = highlights.filter((h) => h.value && h.label);
  const visibleRows = rows.filter((r) => r.label && r.value);

  if (!visibleHighlights.length && !visibleRows.length) return null;

  return (
    <div className="mt-2">
      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[13px] text-muted">
        {visibleHighlights.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 && <span aria-hidden="true">·</span>}
            <span>
              <span className="font-medium text-ink tabular-nums">{item.value}</span>{" "}
              {item.label}
            </span>
          </Fragment>
        ))}

        {visibleRows.length > 0 && (
          <>
            {visibleHighlights.length > 0 && <span aria-hidden="true">·</span>}
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls={id}
              className="group inline-flex cursor-pointer items-baseline gap-1 border-0 bg-transparent p-0 font-[inherit] text-[13px] text-ink"
            >
              <span className="underline decoration-underline underline-offset-3 group-hover:decoration-ink">
                {toggle}
              </span>
              <span
                aria-hidden="true"
                className={`inline-block transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              >
                ↓
              </span>
            </button>
          </>
        )}
      </div>

      {visibleRows.length > 0 && (
        <div
          id={id}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:transition-none ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="pt-3.5 pb-1">
              {period && (
                <p className="m-0 mb-2 text-[11px] tracking-[0.06em] text-muted uppercase">
                  {period}
                </p>
              )}
              <dl className="m-0 border-t border-hairline">
                {visibleRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-hairline py-2.5 text-[13px] last:border-b-0"
                  >
                    <dt className="min-w-0 text-muted">
                      <span>{row.label}</span>
                      {row.detail && (
                        <span className="ml-1.5 text-[12px] text-muted/80">
                          ({row.detail})
                        </span>
                      )}
                    </dt>
                    <dd className="m-0 flex shrink-0 items-baseline gap-1.5 text-right font-medium text-ink tabular-nums">
                      <span>{row.value}</span>
                      {row.change && (
                        <span className="text-[12px] font-normal text-muted">
                          {row.change}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
