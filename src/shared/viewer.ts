// Loaded on demand: the photo viewer and its styles are not part of the first page load.
import { Fancybox } from "@fancyapps/ui/dist/fancybox";
import { en_EN } from "@fancyapps/ui/dist/fancybox/l10n/en_EN";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { bindGallerySwipe } from "./gallerySwipe";

const ru_RU = {
  ...en_EN,
  IMAGE_ERROR: "Не удалось загрузить изображение",
  ZOOM_IN: "Увеличить",
  ZOOM_OUT: "Уменьшить",
  TOGGLE_FULL: "Переключить масштаб",
  TOGGLE_1TO1: "Реальный размер",
  ITERATE_ZOOM: "Изменить масштаб",
  RESET: "Сбросить",
  ERROR: "Что-то пошло не так. <br /> Попробуйте позже.",
  GOTO: "Перейти к изображению %d",
  DOWNLOAD: "Скачать",
  TOGGLE_FULLSCREEN: "Полноэкранный режим",
  TOGGLE_EXPAND: "Развернуть",
  TOGGLE_THUMBS: "Миниатюры",
  TOGGLE_AUTOPLAY: "Слайд-шоу",
  CLOSE: "Закрыть",
  NEXT: "Следующее изображение",
  PREV: "Предыдущее изображение",
  MODAL: "Закрыть просмотр можно клавишей Esc",
  NO_CAPTION: "Без подписи",
};

export function openViewer(
  link: HTMLElement,
  options: { reduced: boolean; onOpen: () => void; onClose: () => void },
) {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>('[data-fancybox="case"]'),
  );
  let unbindSwipe = () => {};
  Fancybox.fromNodes(nodes, {
    startIndex: Math.max(0, nodes.indexOf(link)),
    l10n: ru_RU,
    Carousel: {
      Thumbs: {
        thumbTpl:
          '<button aria-label="Перейти к изображению {{page}}"><img draggable="false" alt="" data-lazy-src="{{src}}" /></button>',
      },
    },
    ...(options.reduced
      ? { zoomEffect: false, showClass: false, hideClass: false }
      : {}),
    on: {
      init: () => {
        unbindSwipe = bindGallerySwipe();
        options.onOpen();
      },
      destroy: () => {
        unbindSwipe();
        options.onClose();
      },
    },
  });
}
