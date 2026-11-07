import { Reveal } from "./Reveal.jsx";

export function Section({ id, title, className = "mt-20", children }) {
  const headingId = title ? `${id}-title` : undefined;
  return (
    <Reveal as="section" id={id} aria-labelledby={headingId} className={className}>
      {title && (
        <h2 id={headingId} className="m-0 mb-6 text-[14px] font-medium">
          {title}
        </h2>
      )}
      <div>{children}</div>
    </Reveal>
  );
}
