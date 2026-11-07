import { Link } from "./Link.jsx";

/** Label (muted) on the left, value (ink, 500) on the right, hairline dividers. */
export function RowList({ rows, rowPadding = "py-4", wrapValue = false, className = "" }) {
  const visible = rows.filter((r) => r.label && r.value);
  if (!visible.length) return null;

  const valueClass = wrapValue ? "text-right [overflow-wrap:anywhere]" : "";

  return (
    <ul className={`m-0 list-none border-t border-hairline p-0 ${className}`}>
      {visible.map((row) => (
        <li
          key={row.label}
          className={`flex items-baseline justify-between gap-4 border-b border-hairline ${rowPadding}`}
        >
          <span className="text-muted">{row.label}</span>
          {row.href ? (
            <Link href={row.href} className={`font-medium text-ink no-underline ${valueClass}`}>
              {`${row.value} ↗`}
            </Link>
          ) : (
            <span className={`font-medium ${valueClass}`}>{row.value}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
