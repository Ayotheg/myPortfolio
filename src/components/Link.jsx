const isExternal = (href) => /^https?:\/\//.test(href);

// "example.com" (no scheme) → "https://example.com", so a bare domain in
// content.js doesn't become a broken relative link.
const normalize = (href) =>
  /^[a-z][a-z0-9+.-]*:/i.test(href) || /^[/#?.]/.test(href) ? href : `https://${href}`;

/** Real <a>; external http(s) links open in a new tab. */
export function Link({ href: rawHref, className = "", children, ...rest }) {
  const href = normalize(rawHref);
  const external = isExternal(href);
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

/** Underlined link, as in the reference: ink text, #d4d4d4 underline, 3px offset. */
export function TextLink({ className = "", ...props }) {
  return (
    <Link
      className={`text-ink underline decoration-underline underline-offset-3 ${className}`}
      {...props}
    />
  );
}
