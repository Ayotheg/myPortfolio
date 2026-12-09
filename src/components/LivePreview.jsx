import { useEffect, useRef, useState } from "react";
import { Link } from "./Link.jsx";

const VIRTUAL_FEATURED_W = 1200;
const VIRTUAL_COMPACT_W = 1024;
const VIRTUAL_MOBILE_W = 390;

const normalizeUrl = (href) =>
  /^[a-z][a-z0-9+.-]*:/i.test(href) ? href : `https://${href}`;

function displayHost(href) {
  try {
    return new URL(normalizeUrl(href)).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

/**
 * Monochrome live website preview that stays true to the portfolio's black-and-white
 * editorial palette while protecting browser memory:
 * - Mounts the iframe only while near the viewport and unmounts it once scrolled away,
 *   preventing mobile/Safari OOM tab reloads from accumulated cross-origin iframes.
 * - Softly fades in as it enters the viewport (respecting reduced motion).
 * - Renders grayscale by default and gently reveals colour on hover.
 * - Sandboxed (no top-level navigation/modals) and pointer-events-none so scrolling is never hijacked.
 */
export function LivePreview({ href, title, variant = "compact", mode = "desktop" }) {
  const wrapRef = useRef(null);
  const stageRef = useRef(null);

  const [inView, setInView] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [box, setBox] = useState({
    width: variant === "featured" ? 552 : 192,
    height: variant === "featured" ? 310 : 120,
  });

  const src = normalizeUrl(href);
  const host = displayHost(href);
  const isFeatured = variant === "featured";
  const isMobile = mode === "mobile";
  const virtualDesktopW = isFeatured ? VIRTUAL_FEATURED_W : VIRTUAL_COMPACT_W;

  // Reveal softly once on scroll, and mount/unmount the iframe strictly around the viewport.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      setShouldLoad(true);
      return;
    }

    let mountTimer = 0;
    let unmountTimer = 0;

    const revealObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          revealObserver.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    const loadObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        clearTimeout(mountTimer);
        clearTimeout(unmountTimer);

        if (visible) {
          // Small settle delay avoids spawning iframes during fast scroll flicks.
          mountTimer = setTimeout(() => setShouldLoad(true), 150);
        } else {
          // Unmount offscreen iframes to release renderer & GPU texture memory.
          unmountTimer = setTimeout(() => {
            setShouldLoad(false);
            setLoaded(false);
          }, 400);
        }
      },
      { rootMargin: "100px 0px" },
    );

    revealObserver.observe(el);
    loadObserver.observe(el);

    return () => {
      clearTimeout(mountTimer);
      clearTimeout(unmountTimer);
      revealObserver.disconnect();
      loadObserver.disconnect();
    };
  }, []);

  // Keep scaled iframe dimensions accurate without spurious re-renders on sub-pixel shifts.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (width > 0 && height > 0) {
        setBox((prev) =>
          prev.width === width && prev.height === height ? prev : { width, height },
        );
      }
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Safety fallback in case a slow external page paints before firing load.
  useEffect(() => {
    if (!shouldLoad || loaded) return;
    const timer = setTimeout(() => setLoaded(true), 4000);
    return () => clearTimeout(timer);
  }, [shouldLoad, loaded]);

  const desktopScale = box.width / virtualDesktopW;
  const desktopVirtualH = Math.max(640, Math.ceil(box.height / desktopScale));

  const phoneW = Math.round(box.width * 0.56);
  const phoneH = Math.round(box.height * 0.9);
  const mobileScale = phoneW / VIRTUAL_MOBILE_W;
  const mobileVirtualH = Math.max(380, Math.ceil(phoneH / mobileScale));

  return (
    <div
      ref={wrapRef}
      className={`transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.6,0.2,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? "translate-y-0 opacity-100" : "translate-y-2.5 opacity-0"
      } ${isFeatured ? "mt-3 w-full" : "w-full sm:w-[192px] sm:shrink-0"}`}
    >
      <Link
        href={src}
        aria-label={`Open live preview of ${title}`}
        className="group/preview block overflow-hidden rounded-[6px] border border-hairline bg-[#f7f7f7] no-underline transition-colors duration-300 hover:border-ink/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
      >
        {/* Minimal monochrome chrome bar on featured preview */}
        {isFeatured && (
          <div className="flex h-7 items-center justify-between border-b border-hairline bg-paper px-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-1.5 rounded-full bg-underline" />
              <span className="size-1.5 rounded-full bg-underline" />
              <span className="size-1.5 rounded-full bg-underline" />
            </div>
            <span className="truncate px-3 font-mono text-[11px] text-muted">{host}</span>
            <span className="text-[11px] text-muted transition-colors group-hover/preview:text-ink">
              Live ↗
            </span>
          </div>
        )}

        {/* Scaled viewport stage */}
        <div
          ref={stageRef}
          className={`relative w-full overflow-hidden bg-[#f7f7f7] ${
            isFeatured ? "aspect-[16/9]" : "aspect-[16/10]"
          }`}
        >
          {/* Quiet monochrome placeholder while loading */}
          <div
            aria-hidden="true"
            className={`absolute inset-0 flex items-center justify-center overflow-hidden transition-opacity duration-500 ${
              loaded ? "opacity-0" : "opacity-100"
            }`}
          >
            <div className="preview-sheen absolute inset-0 bg-gradient-to-r from-transparent via-paper/70 to-transparent" />
            <span className="relative truncate px-3 font-mono text-[11px] text-muted/80">
              {host}
            </span>
          </div>

          {/* Live rendered iframe (grayscale at rest, soft colour reveal on hover) */}
          {shouldLoad && (
            <div
              className={`absolute inset-0 transition-[opacity,filter] duration-700 ease-out motion-reduce:transition-none ${
                loaded ? "opacity-100" : "opacity-0"
              } grayscale contrast-[1.06] group-hover/preview:grayscale-0 group-hover/preview:contrast-100`}
            >
              {isMobile ? (
                <div className="flex h-full w-full items-end justify-center pt-2">
                  <div
                    className="relative overflow-hidden rounded-t-[10px] border border-b-0 border-ink/15 bg-paper shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
                    style={{ width: phoneW, height: phoneH }}
                  >
                    <iframe
                      src={src}
                      title={`${title} live preview`}
                      loading="lazy"
                      tabIndex={-1}
                      aria-hidden="true"
                      referrerPolicy="no-referrer"
                      sandbox="allow-scripts allow-same-origin"
                      onLoad={() => setLoaded(true)}
                      className="pointer-events-none block border-0 bg-paper"
                      style={{
                        width: VIRTUAL_MOBILE_W,
                        height: mobileVirtualH,
                        transform: `scale(${mobileScale})`,
                        transformOrigin: "top left",
                      }}
                    />
                  </div>
                </div>
              ) : (
                <iframe
                  src={src}
                  title={`${title} live preview`}
                  loading="lazy"
                  tabIndex={-1}
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  sandbox="allow-scripts allow-same-origin"
                  onLoad={() => setLoaded(true)}
                  className="pointer-events-none block border-0 bg-paper"
                  style={{
                    width: virtualDesktopW,
                    height: desktopVirtualH,
                    transform: `scale(${desktopScale})`,
                    transformOrigin: "top left",
                  }}
                />
              )}
            </div>
          )}

          {/* Subtle monochrome hover pill */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 rounded-[999px] border border-hairline bg-paper/92 px-2 py-0.5 text-[11px] font-medium text-ink opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover/preview:opacity-100"
          >
            {isFeatured ? "Visit site ↗" : "↗"}
          </span>
        </div>
      </Link>
    </div>
  );
}
