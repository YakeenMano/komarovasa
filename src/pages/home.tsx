import { isMobile, useMobile } from "../shared/useMobile";
import { useEffect, useState } from "react";
import type { Project } from "../app/projects";
import { experience } from "../entities/experience";
type Slider = typeof import("../widgets/ProjectSlider").DesktopSlider;
let Slider: Slider | undefined;
function loadSlider() {
  return import("../widgets/ProjectSlider").then(
    (m) => (Slider = m.DesktopSlider),
  );
}
// The Swiper slider is only needed on wide screens.
export function preloadHome() {
  return isMobile() ? undefined : loadSlider();
}
function DesktopProjects({ projects }: { projects: Project[] }) {
  const [Loaded, setLoaded] = useState(() => Slider);
  useEffect(() => {
    if (!Loaded) loadSlider().then((s) => setLoaded(() => s));
  }, [Loaded]);
  return Loaded ? (
    <Loaded projects={projects} />
  ) : (
    <section id="projects" aria-label="Проекты" className="min-h-[400px]" />
  );
}
function MobileProjects({ projects }: { projects: Project[] }) {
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
              loading="lazy"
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
export function Home({ projects }: { projects: Project[] }) {
  const mobile = useMobile();
  return (
    <main id="content">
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
        <DesktopProjects projects={projects} />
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
                    aria-hidden="true"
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
