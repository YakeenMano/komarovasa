import { Gallery } from "../entities/Gallery";
export default function Project() {
  return (
    <>
      <div className="flex flex-col gap-[12px] items-start pb-10 pt-16 relative w-full">
        <div className="bg-[#006aff] flex items-center justify-center relative rounded-[9px] size-[32px]">
          <p className="font-extrabold leading-[normal] relative text-[14px] text-[color:white]">
            Е
          </p>
        </div>
        <h1 className="font-extrabold leading-[37px] relative text-[30px] text-[color:#191919] tracking-[-0.6px] w-full">
          LUMO — логотип и концепция трёх линеек
        </h1>
        <div className="flex items-center relative">
          <span className="tag">Концепт · айдентика и упаковка</span>
        </div>
      </div>
      <Gallery id="lumo-23" />
      <div className="case-section">
        <h2>Контекст</h2>
        <p className="case-copy">
          LUMO — молодёжный бренд уходовой и декоративной косметики,
          вдохновлённый корейской бьюти-культурой. Моей задачей было разработать
          логотип, который передаёт игривый характер LUMO и объединяет три
          линейки, у каждой из которых своя палитра
        </p>
      </div>
      <div className="case-section">
        <h2>Задача</h2>
        <p className="case-copy">
          Разработать логотип, который передаёт игривый характер LUMO, и
          показать на примерах, как он может работать в каждой из трёх линеек.
          Предложить, как развивать коллекции через новые средства и
          тематические стикерпаки, чтобы покупатели могли оформлять упаковку
          по-своему
        </p>
      </div>
      <Gallery id="lumo-24" />
      <div className="case-section">
        <h2>Что нужно было учесть</h2>
        <p className="case-copy">
          Линейки должны легко различаться и на полке, и в небольшой карточке
          товара. При этом по логотипу, типографике и композиции покупатель
          должен узнавать LUMO в любом цвете
        </p>
      </div>
      <Gallery id="lumo-25" />
      <div className="case-section">
        <h2>Цель</h2>
        <p className="case-copy">
          Упростить выбор косметики и дать покупателю возможность оформить
          упаковку в своём стиле
        </p>
      </div>
      <Gallery id="lumo-26" />
      <div className="flex flex-col gap-3 items-start pb-[28px] relative w-full">
        <h2>Дизайн-процесс</h2>
        <p className="font-normal leading-[1.3] relative text-[15px] text-[color:#2657c8]">
          Этапы работы
        </p>
        <Gallery id="lumo-27" />
      </div>
      <div className="case-section">
        <h2>Как можно развивать идею</h2>
        <p className="case-copy">
          Предложила дополнить каждую линейку тематическими наклейками.
          Покупатель мог бы смешивать стикеры из разных коллекций и оформлять
          упаковку по-своему. Для бренда эту идею можно развить в подарочные
          наборы и коллаборации
        </p>
      </div>
      <Gallery id="lumo-28" />
      <div className="case-section">
        <h2>Решение</h2>
        <p className="font-normal leading-[0] relative text-[19px] text-[color:#5f5f62] w-full">
          <span className="leading-[1.3]">{`Я предложила три цветовых направления, вдохновлённых корейской бьюти-эстетикой. `}</span>
          <span className="font-bold leading-[1.3]">Зелёная линейка</span>
          <span className="leading-[1.3]">{` передаёт характер мягкого ухода через свежие оттенки и растительные детали. `}</span>
          <span className="font-bold leading-[1.3]">Розовая</span>
          <span className="leading-[1.3]">{` ассоциируется с увлажнением и сиянием благодаря кремовым текстурам и глянцевым акцентам. `}</span>
          <span className="font-bold leading-[1.3]">Оранжевая</span>
          <span className="leading-[1.3]">{` объединяет санскрины и летний уход с помощью солнечной палитры и тропических мотивов`}</span>
        </p>
      </div>
      <div className="case-section">
        <h2>Результат для бренда</h2>
        <div className="result">
          <p className="font-extrabold leading-[normal] relative text-[19px]">
            -
          </p>
          <p className="flex-[1_0_0] font-normal leading-[0] min-w-px relative text-[17px]">
            <span className="font-bold leading-[1.3]">
              Понятный ассортимент.
            </span>
            <span className="leading-[1.3]">{` Цвет помогает сориентироваться в линейках ещё до чтения этикетки`}</span>
          </p>
        </div>
        <div className="result">
          <p className="font-extrabold leading-[normal] relative text-[19px]">
            -
          </p>
          <p className="flex-[1_0_0] font-normal leading-[0] min-w-px relative text-[17px]">
            <span className="font-bold leading-[1.3]">
              Система для расширения.
            </span>
            <span className="leading-[1.3]">{` Новые продукты можно добавлять в существующие коллекции, сохраняя общий стиль упаковки и промоматериалов`}</span>
          </p>
        </div>
        <div className="result">
          <p className="font-extrabold leading-[normal] relative text-[19px]">
            -
          </p>
          <p className="flex-[1_0_0] font-normal leading-[0] min-w-px relative text-[17px]">
            <span className="font-bold leading-[1.3]">
              Идея для продвижения.
            </span>
            <span className="leading-[1.3]">{` Примеры кастомизации можно показывать в соцсетях, а тематические стикерпаки выпускать в наборах и коллаборациях`}</span>
          </p>
        </div>
      </div>
    </>
  );
}
