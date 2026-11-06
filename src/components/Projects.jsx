import { useState } from "react";
import { projects } from "../data/content";

const ordered = [...projects].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));

export default function Projects() {
  const [preview, setPreview] = useState(null); // { src, x, y }

  return (
    <ul className="border-t border-line" onMouseLeave={() => setPreview(null)}>
      {ordered.map((p, i) => (
        <li
          key={p.title}
          className="group border-b border-line py-5"
          onMouseMove={(e) =>
            p.image ? setPreview({ src: p.image, x: e.clientX, y: e.clientY }) : setPreview(null)
          }
        >
          <div className="flex items-baseline gap-4">
            <span className="w-6 shrink-0 text-xs tabular-nums text-faint">
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-medium">{p.title}</h3>
                <div className="flex shrink-0 gap-3 text-sm text-muted">
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                      Live ↗
                    </a>
                  )}
                  {p.code && (
                    <a href={p.code} target="_blank" rel="noreferrer" className="transition-colors hover:text-ink">
                      Code ↗
                    </a>
                  )}
                </div>
              </div>

              {p.description && <p className="mt-1 text-muted">{p.description}</p>}

              {p.stack?.length > 0 && (
                <p className="mt-2 text-xs text-faint">{p.stack.join(" · ")}</p>
              )}

              {p.image && (
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="preview-inline mt-4 aspect-[4/3] w-full rounded-md object-cover"
                />
              )}
            </div>
          </div>
        </li>
      ))}

      {preview && (
        <img
          src={preview.src}
          alt=""
          className="preview-float"
          style={{ left: preview.x + 24, top: preview.y - 90 }}
        />
      )}
    </ul>
  );
}
