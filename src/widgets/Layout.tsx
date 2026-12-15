const behance = (
  <a
    href="https://www.behance.net/komarovasofya"
    target="_blank"
    rel="noopener noreferrer"
  >
    Behance
  </a>
);
function Logo() {
  return (
    <a className="flex items-center gap-2.5" href="/">
      <span className="grid place-items-center rounded-full size-[46px] bg-[#333a47] text-white text-lg font-bold">
        СК
      </span>
      <span>
        <strong className="block text-[21px] leading-[25px]">
          Софья Комарова
        </strong>
        <span className="block text-[15px] leading-[1.3] opacity-65 mt-0.5">
          Графический дизайнер
        </span>
      </span>
    </a>
  );
}
export function Header() {
  return (
    <header
      id="top"
      className="flex flex-wrap gap-5 justify-between items-center min-h-[89px] border-b border-[#eee] px-6 py-5"
    >
      <Logo />
      <nav className="flex gap-9 mr-5 leading-[1.3]">
        <a href="/#projects">Проекты</a>
        <a href="/#experience">Опыт</a>
        <a href="#contacts">Контакты</a>
        {behance}
      </nav>
    </header>
  );
}
export function Footer() {
  return (
    <footer id="contacts" className="bg-[#0d0d0e] text-white px-6 pt-10 pb-6">
      <div className="grid gap-6 md:grid-cols-[3fr_1.9fr_0.9fr] pb-[28px] border-b border-[#2e2e30]">
        <div>
          <h2 className="text-[clamp(32px,3vw,52px)] leading-[1.115] font-extrabold tracking-tight">
            Обсудим ваш проект
          </h2>
          <p className="text-[21px] my-3 leading-[1.3] text-[#bebec2]">
            Работаю с компаниями и агентствами
          </p>
          <a
            className="inline-block bg-white text-black py-[15px] leading-6 px-5 rounded-xl text-[18px]"
            href="https://t.me/dsgn_sof"
            target="_blank"
            rel="noopener noreferrer"
          >
            Написать в Telegram →
          </a>
        </div>
        <div className="grid content-start gap-3 text-[17px] leading-[1.3]">
          <h3>Чем могу помочь</h3>
          <p>Рекламные кампании</p>
          <p>Дизайн для соцсетей и рассылок</p>
          <p>Айдентика и логотипы</p>
        </div>
        <div className="grid content-start gap-4 text-[17px] leading-[1.3]">
          <h3>Портфолио</h3>
          <a href="/#projects">Все проекты →</a>
          <div>{behance} →</div>
        </div>
      </div>
      <div className="flex items-center justify-between pt-[28px]">
        <Logo />
        <a className="md:mr-6" href="#top">
          Наверх ↑
        </a>
      </div>
    </footer>
  );
}
