import { useMobile } from "./useMobile";
export function Photo({ src, alt }: { src: string; alt: string }) {
  const mobile = useMobile();
  return (
    <a
      className="block h-full cursor-zoom-in"
      data-fancybox="case"
      href={src + "?v=20261216"}
      aria-label={alt + " — открыть в полном размере"}
    >
      {mobile && src === "/work/edem-5-0.webp" ? (
        <div className="edem-cover edem-detail">
          <img src="/edem-case.svg" alt="" />
        </div>
      ) : (
        <img
          // loading must come before src, or the browser starts the download eagerly
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          src={src.replace("/work/", "/preview/") + "?v=20261216"}
          alt=""
        />
      )}
    </a>
  );
}
