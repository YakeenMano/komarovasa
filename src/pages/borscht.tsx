import { Gallery } from "../entities/Gallery";
export default function Project() {
  return (
    <>
      <div className="flex flex-col gap-[12px] items-start pb-10 pt-16 relative w-full">
        <div className="bg-[#62392b] flex items-center justify-center relative rounded-[46px] size-[32px]">
          <p className="font-extrabold leading-[normal] relative text-[14px] text-[color:white]">
            BB
          </p>
        </div>
        <h1 className="font-extrabold leading-[0] relative text-[30px] text-[color:#191919] tracking-[-0.6px] w-full">
          <span className="block leading-[37px] mb-0">
            Фирменный стиль для бистро
          </span>
          <span className="block leading-[37px]">Borscht Bureau</span>
        </h1>
        <div className="flex gap-2 items-center relative">
          <span className="tag">Айдентика</span>
          <span className="tag">Флорида, США</span>
        </div>
      </div>
      <Gallery id="borscht-9" />
      <div className="case-section">
        <h2>Контекст</h2>
        <p className="case-copy">
          Ко мне обратились партнёры ресторана «Бабушка» во Флориде. Они решили
          разделить бизнес и готовили к открытию Borscht Bureau — бистро русской
          кухни. Для запуска им нужен был фирменный стиль, который можно
          использовать в меню, соцсетях и других материалах бистро. В дизайне
          клиент хотел видеть мотивы русского фольклора в современной подаче
        </p>
      </div>
      <div className="case-section">
        <h2>Задача</h2>
        <p className="case-copy">
          Разработать современный фирменный стиль Borscht Bureau с отсылками к
          русскому фольклору. Объединить персонажа, логотип, палитру и графику в
          систему, которую команда сможет адаптировать под разные форматы.
          Показать применение стиля на мокапах и собрать брендбук
        </p>
      </div>
      <Gallery id="borscht-10" />
      <div className="case-section">
        <h2>Цель</h2>
        <p className="case-copy">
          Дать Borscht Bureau собственный узнаваемый образ и подготовить
          материалы для открытия и будущих мероприятий
        </p>
      </div>
      <div className="flex flex-col gap-3 items-start pb-[52px] relative w-full">
        <h2>Дизайн-процесс</h2>
        <p className="font-normal leading-[1.3] relative text-[15px] text-[color:#2657c8]">
          Этапы работы
        </p>
        <Gallery id="borscht-11" />
      </div>
      <div className="case-section">
        <h2>Идея</h2>
        <p className="case-copy">
          Познакомить гостей с характером русской кухни через медведя из
          народных сказок. Он стал главным героем бистро и связал разные
          носители в одну айдентику
        </p>
      </div>
      <Gallery id="borscht-12" />
      <div className="case-section">
        <h2>Что нужно было учесть</h2>
        <p className="case-copy">
          Для части гостей это могло стать первым знакомством с русской кухней.
          Нужен был персонаж, которого легко узнать с первого взгляда, а отсылки
          к сказкам могли раскрываться через детали
        </p>
      </div>
      <Gallery id="borscht-13" />
      <div className="case-section">
        <h2>Решение</h2>
        <div className="font-normal leading-[0] relative text-[19px] text-[color:#5f5f62] w-full whitespace-pre-wrap">
          <p className="leading-[1.3] mb-0">
            Начала с русских сказок и фольклорных образов. Вместе с клиентом
            рассмотрели несколько героев и остановились на медведе. Его легко
            узнать по силуэту, поэтому персонаж мог работать в разных масштабах,
            от фавикона до крупного макета
          </p>
          <p className="leading-[1.3] mb-0">​</p>
          <p className="leading-[1.3] mb-0">
            Вокруг медведя собрала фирменную графику. Палитру подбирала так,
            чтобы передать тепло и гостеприимство бистро. Персонаж, цвета и
            типографика стали основой, из которой можно собирать новые
            композиции под разные события
          </p>
          <p className="leading-[1.3] mb-0">​</p>
          <p className="leading-[1.3]">
            На мокапах показала клиенту, как стиль выглядит на носителях и в
            соцсетях. Версии логотипа, фавиконы и примеры применения собрала в
            брендбук
          </p>
        </div>
      </div>
      <div className="flex flex-col gap-10 items-start pb-[52px] relative w-full">
        <h2>Визуалы проекта</h2>
        <Gallery id="borscht-14" />
        <Gallery id="borscht-15" />
      </div>
      <div className="case-section">
        <h2>Результат</h2>
        <div className="font-normal leading-[0] relative text-[19px] text-[color:#5f5f62] w-full whitespace-pre-wrap">
          <p className="mb-0">
            <span className="font-bold leading-[1.3]">
              Дала бистро собственный образ после разделения бизнеса.
            </span>
            <span className="leading-[1.3]">{` Медведь из русских сказок стал знаком, по которому можно узнать Borscht Bureau. Клиент утвердил айдентику с первого показа.`}</span>
          </p>
          <p className="leading-[1.3] mb-0">​</p>
          <p className="mb-0">
            <span className="font-bold leading-[1.3]">
              Подготовила оформление к открытию.
            </span>
            <span className="leading-[1.3]">{` У команды были версии логотипа, фавиконы и примеры макетов для соцсетей и носителей.`}</span>
          </p>
          <p className="leading-[1.3] mb-0">​</p>
          <p className="mb-0">
            <span className="font-bold leading-[1.3]">
              Продумала стиль для будущих мероприятий.
            </span>
            <span className="leading-[1.3]">{` По брендбуку команда может менять текст и композицию под конкретное событие и собирать новые макеты из готовых фирменных элементов.`}</span>
          </p>
          <p className="leading-[1.3] mb-0">​</p>
          <p className="leading-[1.3]">
            На момент сдачи проекта бистро готовилось к открытию.
          </p>
        </div>
      </div>
    </>
  );
}
