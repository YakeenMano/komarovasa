import { SnowToggle } from "./Snow";
import { useLayoutEffect, useRef } from "react";
const behance = (
  <a
    href="https://www.behance.net/komarovasofya"
    target="_blank"
    rel="noopener noreferrer"
  >
    Behance
  </a>
);
function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <div className="profile flex items-center gap-3">
      <a
        href="https://t.me/dsgn_sof"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Написать Софье в Telegram"
        className="relative block size-[46px] shrink-0 rounded-full overflow-hidden"
      >
        {footer ? (
          <b className="monogram grid place-items-center h-full bg-[#242428]">
            СК
          </b>
        ) : (
          <img
            className="absolute max-w-none w-[130.43%] h-auto left-[-20.81%] top-[-23.92%]"
            src="/sofya.webp"
            width="240"
            height="320"
            alt="Софья Комарова"
          />
        )}
      </a>
      <a href="/">
        <strong className="block text-[21px] leading-[25px]">
          Софья Комарова
        </strong>
        <span className="block text-[15px] leading-[1.3] opacity-65 mt-0.5">
          Графический дизайнер
        </span>
      </a>
    </div>
  );
}
export function Header({ project }: { project: boolean }) {
  const header = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const node = header.current!;
    const update = () =>
      document.documentElement.style.setProperty(
        "--header-height",
        node.offsetHeight + "px",
      );
    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <header
      ref={header}
      className="sticky top-0 z-30 bg-white flex flex-wrap gap-5 justify-between items-center min-h-[89px] border-b border-[#eee] px-6 py-5"
    >
      <Logo />
      <div className="mobile-only mobile-behance">
        {behance} <span aria-hidden="true">→</span>
      </div>
      <nav
        aria-label="Основная навигация"
        data-case={project}
        className="flex items-center gap-9 mr-5 leading-[1.3]"
      >
        <a href="/#projects">
          {project && (
            <span className="mobile-only" aria-hidden="true">
              ←{" "}
            </span>
          )}
          Проекты
        </a>
        <a className={project ? "desktop-only" : ""} href="/#experience">
          Опыт
        </a>
        <a href="#contacts">Контакты</a>
        <span className="desktop-only">{behance}</span>
        <SnowToggle />
      </nav>
    </header>
  );
}
export function Footer() {
  const maxProfile = import.meta.env.VITE_MAX_PROFILE;
  return (
    <footer id="contacts" className="bg-[#0d0d0e] text-white px-6 pt-10 pb-6">
      <div className="grid gap-6 contacts-grid pb-[28px] border-b border-[#2e2e30]">
        <div className="contact-intro">
          <h2 className="text-[clamp(32px,3vw,52px)] leading-[1.115] font-extrabold tracking-tight">
            Обсудим ваш проект
          </h2>
          <p className="text-[21px] my-3 leading-[1.3] text-[#bebec2]">
            Работаю с компаниями и агентствами
          </p>
        </div>
        <div className="contact-actions">
          <a
            className="contact-button bg-white text-[#191919] font-medium"
            href="https://t.me/dsgn_sof"
            target="_blank"
            rel="noopener noreferrer"
          >
            Написать в Telegram <span aria-hidden="true">→</span>
          </a>
          {maxProfile && (
            <a
              className="contact-button bg-[#bebec2] text-[#3f3f3f]"
              href={maxProfile}
              target="_blank"
              rel="noopener noreferrer"
            >
              Написать в MAX
            </a>
          )}
        </div>
        <div className="grid content-start gap-3 text-[17px] leading-[1.3]">
          <h3>Чем могу помочь</h3>
          <p>Рекламные кампании</p>
          <p>Дизайн для соцсетей и рассылок</p>
          <p>Айдентика и логотипы</p>
        </div>
        <div className="grid content-start gap-4 text-[17px] leading-[1.3]">
          <h3>Портфолио</h3>
          <a href="/#projects">
            Все проекты <span aria-hidden="true">→</span>
          </a>
          <div>
            {behance} <span aria-hidden="true">→</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-[28px]">
        <Logo footer />
        <a className="md:mr-6" href="#top">
          Наверх <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
