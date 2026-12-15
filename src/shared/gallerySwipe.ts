import { Fancybox } from "@fancyapps/ui/dist/fancybox";

// Panzoom can consume a horizontal drag even when the image is at its fitted size.
export function bindGallerySwipe() {
  let start:
    | { x: number; y: number; slide: ReturnType<typeof Fancybox.getSlide> }
    | undefined;
  function down(e: PointerEvent) {
    start = undefined;
    if (
      !e.isPrimary ||
      e.pointerType !== "touch" ||
      !(e.target instanceof Element) ||
      !e.target.closest(".f-panzoom__content")
    )
      return;
    const slide = Fancybox.getSlide();
    if (slide && !slide.panzoomRef?.isExpanded())
      start = { x: e.clientX, y: e.clientY, slide };
  }
  function up(e: PointerEvent) {
    const initial = start;
    start = undefined;
    if (!initial || e.type === "pointercancel") return;
    const dx = e.clientX - initial.x;
    if (
      Math.abs(dx) < 48 ||
      Math.abs(dx) < 1.5 * Math.abs(e.clientY - initial.y)
    )
      return;
    // Let the carousel handle the gesture first, without advancing twice.
    requestAnimationFrame(() => {
      if (
        initial.slide !== Fancybox.getSlide() ||
        initial.slide?.panzoomRef?.isExpanded()
      )
        return;
      const carousel = Fancybox.getCarousel();
      if (dx < 0) carousel?.next();
      else carousel?.prev();
    });
  }
  document.addEventListener("pointerdown", down, true);
  document.addEventListener("pointerup", up, true);
  document.addEventListener("pointercancel", up, true);
  return () => {
    document.removeEventListener("pointerdown", down, true);
    document.removeEventListener("pointerup", up, true);
    document.removeEventListener("pointercancel", up, true);
  };
}
