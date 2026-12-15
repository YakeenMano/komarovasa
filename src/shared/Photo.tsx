import { Fancybox } from "@fancyapps/ui/dist/fancybox";

export function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <a
      className="block h-full cursor-zoom-in"
      href={src}
      onClick={(event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        Fancybox.show(
          [{ src, type: "image", alt }],
          matchMedia("(prefers-reduced-motion: reduce)").matches
            ? { zoomEffect: false, showClass: false, hideClass: false }
            : {},
        );
      }}
    >
      <img
        className="size-full object-cover"
        loading="lazy"
        src={src}
        alt={alt}
      />
    </a>
  );
}
