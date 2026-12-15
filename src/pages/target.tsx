import { Gallery } from "../entities/Gallery";
export default function Project() {
  return (
    <>
      <div className="flex flex-col gap-[12px] items-start pb-10 pt-16 relative w-full">
        <div className="bg-[#f18a00] flex items-center justify-center relative rounded-[38px] size-[32px]">
          <p className="font-extrabold leading-[normal] relative text-[14px] text-[color:white]">
            Т
          </p>
        </div>
        <h1 className="font-extrabold leading-[37px] relative text-[30px] text-[color:#191919] tracking-[-0.6px] w-full">
          Дизайн чековой акции «ТАРГЕТни миллион!»
        </h1>
        <div className="flex gap-2 items-center relative">
          <span className="tag">Промодизайн</span>
          <span className="tag">Чековая акция</span>
          <span className="tag">Бочкари</span>
        </div>
      </div>
      <Gallery id="target-16" />
      <div className="case-section">
        <h2>Контекст</h2>
        <p className="case-copy">
          В 2024 году бренд энергетиков TARGET обновил позиционирование вокруг
          идеи достижения целей. Команда WOW поддержала его чековой акцией
          «ТАРГЕТни миллион!». Я разработала дизайн промоматериалов
        </p>
      </div>
      <Gallery id="target-17" />
      <div className="case-section">
        <h2>Задача</h2>
        <p className="case-copy">
          Оформить акцию так, чтобы покупатель сразу заметил главный приз, узнал
          TARGET и понял, что для участия нужно купить напиток и
          зарегистрировать чек на промосайте
        </p>
      </div>
      <Gallery id="target-18" />
      <div className="case-section">
        <h2>Цель</h2>
        <p className="case-copy">
          Стимулировать покупку TARGET и дать покупателю понятный повод
          зарегистрировать чек
        </p>
      </div>
      <div className="flex flex-col gap-3 items-start pb-[52px] relative w-full">
        <h2>Дизайн-процесс</h2>
        <p className="font-normal leading-[1.3] relative text-[15px] text-[color:#2657c8]">
          Этапы работы
        </p>
        <Gallery id="target-19" />
      </div>
      <div className="case-section">
        <h2>Идея</h2>
        <p className="case-copy">
          Команда связала достижение целей со временем и деньгами. В розыгрыше
          эту идею выразили через смарт-часы и главный приз в миллион рублей.
        </p>
      </div>
      <div className="case-section">
        <h2>Что нужно было учесть</h2>
        <p className="case-copy">
          Баннер часто видят мельком. За это время человек должен понять, что
          разыгрывает TARGET и где узнать условия участия
        </p>
      </div>
      <Gallery id="target-20" />
      <div className="case-section">
        <h2>Решение</h2>
        <p className="case-copy">
          Использовала круги мишени на оранжевом фоне, чтобы связать акцию с
          брендом. Миллион выделила крупным контрастным блоком рядом с банками
          TARGET. При адаптации меняла расположение элементов, чтобы приз и
          продукт оставались заметны в разных пропорциях
        </p>
      </div>
      <div className="flex flex-col gap-10 items-start pb-[52px] relative w-full">
        <h2>Визуалы проекта</h2>
        <Gallery id="target-21" />
        <video
          className="aspect-video w-full bg-black"
          aria-label="Рекламный ролик «ТАРГЕТни миллион!»"
          src="/work/target.mp4"
          controls
          playsInline
          preload="metadata"
        >
          <a href="/work/target.mp4">Скачать ролик TARGET</a>
        </video>
      </div>
      <div className="case-section">
        <h2>Результаты</h2>
        <p className="font-normal leading-[0] relative text-[19px] text-[color:#5f5f62] w-full">
          <span className="leading-[1.3]">{`Разработала промоматериалы TARGET, которые разместили в Новосибирске. В макетах выделила главный приз и показала, куда перейти для регистрации чека. За первый месяц рекламный ролик `}</span>
          <span className="font-bold leading-[1.3]">
            набрал вдвое больше просмотров, чем планировали
          </span>
          <span className="leading-[1.3]">{`. За всю кампанию участники зарегистрировали `}</span>
          <span className="font-bold leading-[1.3]">более 30 000 чеков</span>
          <span className="leading-[1.3]">
            , а Новосибирская область вошла в число самых активных регионов
          </span>
        </p>
      </div>
    </>
  );
}
