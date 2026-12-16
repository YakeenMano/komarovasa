import { useMobile } from "../shared/useMobile";
import { Gallery } from "./Gallery";
const steps = {
  "edem-7": [
    "Референсы и форматы",
    "Три концепции",
    "Выбор направления",
    "Серия баннеров",
    "Адаптации",
    "Проверка форматов",
  ],
  "halva-34": [
    "Задача",
    "Анализ и подбор рефов",
    "Поиск вариантов",
    "Сборка макетов",
    "Проверка макетов и адаптация",
  ],
  "target-19": [
    "Позиционирование",
    "Механика акции",
    "Ключевой визуал",
    "Адаптации",
    "Макеты к размещению",
  ],
  "lumo-27": [
    "Идея",
    "Цветовые линейки",
    "Упаковка",
    "Визуалы",
    "Стикеры",
    "Презентация клиенту",
  ],
  "borscht-11": [
    "Бриф и созвон",
    "Погружение в тематику",
    "Отрисовки логотипов",
    "Айдентика",
    "Согласование",
    "Брендбук",
  ],
};
export function Process({ id }: { id: keyof typeof steps }) {
  return (
    <section
      className="process flex flex-col gap-3"
      style={{
        paddingBottom: id === "halva-34" ? 40 : id === "lumo-27" ? 28 : 52,
      }}
    >
      <h2>Дизайн-процесс</h2>
      {!useMobile() ? (
        <div>
          <p className="text-[15px] leading-[1.3] text-accent mb-3">
            Этапы работы
          </p>
          <Gallery
            id={id}
            alt={
              "Этапы работы: " +
              steps[id].map((step, i) => `${i + 1}. ${step}`).join("; ")
            }
          />
        </div>
      ) : (
        <ol data-process={id}>
          {steps[id].map((step, i) => (
            <li key={step}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
