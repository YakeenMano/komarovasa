import gallery from "./gallery.json";
import { Photo } from "../shared/Photo";

// Tile coordinates use the original Figma frame as the reference for proportional gaps.
export function Gallery({ id }: { id: keyof typeof gallery }) {
  const frame = gallery[id];
  const { width, height, space, tiles } = frame;
  const caption = "caption" in frame ? frame.caption : undefined;
  const base = "/work/" + id;
  return (
    <figure
      className="mx-auto w-full"
      style={{ maxWidth: width, paddingBottom: caption ? 24 : space }}
    >
      <div className="relative" style={{ aspectRatio: width + "/" + height }}>
        {tiles.map(([x, y, w, h], i) => (
          <div
            key={i}
            className="absolute"
            style={{
              left: (x / width) * 100 + "%",
              top: (y / height) * 100 + "%",
              width: (w / width) * 100 + "%",
              height: (h / height) * 100 + "%",
            }}
          >
            <Photo
              src={base + "-" + i + ".webp"}
              alt={
                caption ||
                (frame.diagram
                  ? "Этапы работы"
                  : "Иллюстрация проекта " + (i + 1))
              }
            />
          </div>
        ))}
        {frame.overlay && (
          <img
            className="pointer-events-none absolute inset-0 w-full"
            alt=""
            src={base + "-decor.webp"}
          />
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 leading-[1.3] text-[#747477]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
