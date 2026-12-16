import { useRef, type PointerEvent } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import type { Project } from "../app/projects";
export function DesktopSlider({ projects }: { projects: Project[] }) {
  const tip = useRef<HTMLDivElement>(null);
  const swiper = useRef<SwiperInstance>(null);
  function hideTip() {
    tip.current?.removeAttribute("data-visible");
  }
  function positionTip(event: PointerEvent<HTMLAnchorElement>) {
    const node = tip.current;
    if (!node || event.pointerType !== "mouse" || event.buttons !== 0)
      return hideTip();
    const { clientX: x, clientY: y } = event;
    const left =
      x + 18 + node.offsetWidth > window.innerWidth - 10
        ? x - node.offsetWidth - 18
        : x + 18;
    const top =
      y + 20 + node.offsetHeight > window.innerHeight - 10
        ? y - node.offsetHeight - 16
        : y + 20;
    node.style.transform =
      "translate3d(" + Math.max(8, left) + "px," + Math.max(8, top) + "px,0)";
    node.dataset.visible = "true";
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <section
      id="projects"
      aria-label="Проекты"
      onFocus={() => swiper.current?.autoplay?.stop()}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          swiper.current?.autoplay?.start();
      }}
    >
      <Swiper
        onSwiper={(s) => (swiper.current = s)}
        modules={[Autoplay, Keyboard, A11y]}
        loop
        centeredSlides
        slidesPerView="auto"
        initialSlide={2}
        spaceBetween={12}
        grabCursor
        keyboard={{ enabled: true, onlyInViewport: true }}
        speed={reduced ? 0 : 300}
        autoplay={
          reduced
            ? false
            : {
                delay: 5000,
                waitForTransition: false,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }
        }
      >
        {/* Loop mode needs more slides than fit on screen: the second copy is
            hidden from screen readers and the tab order. */}
        {[...projects, ...projects].map(({ slug, name, tags, cover }, i) => (
          <SwiperSlide
            key={slug + i}
            aria-hidden={i >= projects.length || undefined}
          >
            <a
              tabIndex={i >= projects.length ? -1 : undefined}
              onPointerEnter={positionTip}
              onPointerMove={positionTip}
              onPointerDown={hideTip}
              onPointerCancel={hideTip}
              onPointerLeave={hideTip}
              className="card block"
              href={"/" + slug}
            >
              <div className="overflow-hidden">
                <img
                  width={617}
                  height={353}
                  className="w-full"
                  loading={i >= projects.length ? "lazy" : undefined}
                  src={cover}
                  alt=""
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-[15px]">
                <strong className="tag font-semibold">{name}</strong>
                {tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          </SwiperSlide>
        ))}
      </Swiper>
      <div ref={tip} className="case-tip" aria-hidden="true">
        <span>
          Ознакомиться с кейсом{" "}
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </span>
      </div>
    </section>
  );
}
