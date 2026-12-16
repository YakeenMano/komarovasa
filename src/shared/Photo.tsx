export function Photo({ src, alt }: { src: string; alt: string }) {
  const full = src + "?v=20261216-hd";
  const preview = full.replace("/work/", "/preview/");
  return (
    <a
      className="block h-full cursor-zoom-in"
      data-fancybox="case"
      href={full}
      aria-label={alt + " — открыть в полном размере"}
    >
      <img
        // loading must come before src, or the browser starts the download eagerly
        loading="lazy"
        decoding="async"
        className="size-full object-cover"
        srcSet={preview + " 2x, " + full + " 3x"}
        src={preview}
        alt=""
      />
    </a>
  );
}
