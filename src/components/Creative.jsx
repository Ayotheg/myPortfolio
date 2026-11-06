import { creative } from "../data/content";

export default function Creative() {
  return (
    <div>
      <p className="text-muted">{creative.blurb}</p>

      <div className="mt-6 grid grid-cols-3 gap-2">
        {creative.items.map((item, i) => (
          <a
            key={i}
            href={creative.instagram}
            target="_blank"
            rel="noreferrer"
            className="group relative block aspect-square overflow-hidden rounded-md bg-neutral-100"
          >
            {item.src && item.type === "video" ? (
              <video
                src={item.src}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            ) : item.src ? (
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
              />
            ) : (
              <span className="flex h-full w-full items-center justify-center p-2 text-center text-xs text-faint">
                {item.alt}
              </span>
            )}
          </a>
        ))}
      </div>

      {creative.instagram && (
        <a href={creative.instagram} target="_blank" rel="noreferrer" className="link mt-5 inline-block text-sm">
          See more on Instagram ↗
        </a>
      )}
    </div>
  );
}
