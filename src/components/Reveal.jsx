import { useLayoutEffect, useRef, useState } from "react";

/**
 * Fades its content in as it scrolls into view and out as it leaves
 * (upwards or downwards). Uses a scroll-position check so it stays correct
 * even if the visitor jumps around the page. Content is visible by default,
 * and reduced-motion users see no fading (see index.css).
 */
export function Reveal({ as: Tag = "div", className = "", children, ...rest }) {
  const ref = useRef(null);
  const [state, setState] = useState("in"); // "in" | "above" | "below"

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;

    const check = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.top > vh * 0.92) setState("below");
      else if (r.bottom < vh * 0.08) setState("above");
      else setState("in");
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <Tag ref={ref} data-reveal={state} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
