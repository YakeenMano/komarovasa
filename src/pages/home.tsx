import { useMobile } from "../shared/useMobile";
import { useRef, type PointerEvent } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Autoplay, Keyboard } from "swiper/modules";
import "swiper/css";
import { experience } from "../entities/experience";
type Card = { cover: string; slug: string; name: string; tags: string[] };
function DesktopSlider({ projects }: { projects: Card[] }) {
  const tip = useRef<HTMLDivElement>(null);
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
    <section id="projects" aria-label="Проекты">
      <Swiper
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
        {[...projects, ...projects].map(({ slug, name, tags, cover }, i) => (
          <SwiperSlide key={slug + i}>
            <a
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
function MobileProjects({ projects }: { projects: Card[] }) {
  return (
    <section id="projects" className="mobile-projects">
      <h2>Проекты</h2>
      {projects.map(({ slug, name, cover, tags }) => (
        <a key={slug} href={"/" + slug}>
          {slug === "edem" ? (
            <div className="edem-cover">
              <img src="/edem-mobile.svg" alt="" />
            </div>
          ) : (
            <img
              src={cover}
              width="617"
              height="353"
              alt=""
              className="w-full"
            />
          )}
          <strong>
            {name}
            <span aria-hidden="true">→</span>
          </strong>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <span className="tag" key={t}>
                {t}
              </span>
            ))}
          </div>
        </a>
      ))}
    </section>
  );
}
export function Home({ projects }: { projects: Card[] }) {
  const mobile = useMobile();
  return (
    <main>
      <section className="intro flex justify-between gap-6 flex-wrap px-6">
        <div>
          <h1 className="font-bold">
            Графический дизайнер<span className="desktop-only">. </span>
            <span className="intro-detail">
              Разрабатываю айдентику и визуальные
              <br /> коммуникации для брендов и агентств.
            </span>
          </h1>
          <p className="mt-[13px] text-[#747477] leading-[1.3]">
            Около четырёх лет работаю с рекламой, рассылками и дизайном для
            соцсетей.
            <br /> Веду проект от первых концепций до готовых макетов и
            адаптаций
            <br /> под разные площадки.
          </p>
        </div>
        <div className="desktop-only mr-[21px] mt-1.5">
          <div className="tools flex gap-1 font-extrabold">
            <span className="bg-black">
              <img src="/figma.png" alt="Figma" className="scale-[1.6545]" />
            </span>
            <span className="bg-[#341b0a] text-[#ffaa36]">Ai</span>
            <span className="bg-[#11243d] text-[#59b9ff]">Ps</span>
          </div>
        </div>
        <div className="mobile-only mobile-tools">
          {["Figma", "Illustrator", "Photoshop"].map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      </section>
      {mobile ? (
        <MobileProjects projects={projects} />
      ) : (
        <DesktopSlider projects={projects} />
      )}
      <section
        id="experience"
        className="px-6 pt-[56px] pb-[52px] text-[#5f5f62] flex flex-col gap-3"
      >
        <h2 className="text-[25px] leading-[25px] text-[#191919] font-bold">
          Опыт
        </h2>
        {experience.map(
          ([letter, color, company, period, description, ...tags]) => (
            <article key={company} className="pt-4 pb-5">
              <div className="flex justify-between gap-3 flex-wrap items-center md:px-5">
                <h3 className="flex items-center gap-3 font-semibold text-[17px] text-[#191919]">
                  <span
                    className="rounded-full size-7 text-white grid place-items-center text-sm"
                    style={{ background: color }}
                  >
                    {letter}
                  </span>
                  {company}
                </h3>
                <span className="period">{period}</span>
              </div>
              <p className="my-3 max-w-[770px] text-[20px] leading-[1.3]">
                {description}
              </p>
              <div className="flex gap-1.5">
                {tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ),
        )}
      </section>
    </main>
  );
}
