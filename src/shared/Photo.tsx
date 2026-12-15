import { useMobile } from "./useMobile";
export function Photo({ src, alt }: { src: string; alt: string }) {
  const mobile = useMobile();
  return (
    <a className="block h-full cursor-zoom-in" data-fancybox="case" href={src}>
      {mobile && src === "/work/edem-5-0.webp" ? (
        <div className="edem-cover edem-detail">
          <img src="/edem-case.svg" alt={alt} />
        </div>
      ) : (
        <img
          className="size-full object-cover"
          src={src.replace("/work/", "/preview/")}
          alt={alt}
        />
      )}
    </a>
  );
}
