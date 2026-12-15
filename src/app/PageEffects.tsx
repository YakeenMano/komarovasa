import { bindGallerySwipe } from "../shared/gallerySwipe";
import { useLayoutEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { Fancybox } from "@fancyapps/ui/dist/fancybox";

export function PageEffects() {
  useLayoutEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scroll = reduced
      ? null
      : new Lenis({
          autoRaf: true,
          anchors: true,
          prevent: (node) => node.classList.contains("fancybox__container"),
        });
    const selector = '[data-fancybox="case"]';
    Fancybox.bind(selector, {
      ...(reduced
        ? { zoomEffect: false, showClass: false, hideClass: false }
        : {}),
      on: { init: () => scroll?.stop(), destroy: () => scroll?.start() },
    });
    const unbindSwipe = bindGallerySwipe();
    const loader = document.getElementById("loader")!;
    const root = document.getElementById("root")!;
    let finished = false;
    function reveal() {
      if (finished) return;
      finished = true;
      window.clearTimeout(timeout);
      root.inert = false;
      loader.hidden = true;
      document.documentElement.classList.remove("loading");
      scroll?.resize();
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "instant" });
    }
    const timeout = window.setTimeout(reveal, 9000);
    const images = Array.from(document.images).filter(
      (img) => img.getClientRects().length,
    );
    Promise.allSettled([
      document.fonts.ready,
      ...images.map((img) => img.decode()),
    ]).then(reveal);
    function navigate(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey ||
        e.metaKey
      )
        return;
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (
        !link ||
        link.target ||
        link.origin !== location.origin ||
        link.pathname === location.pathname ||
        link.hasAttribute("data-fancybox")
      )
        return;
      loader.hidden = false;
    }
    function restore(e: PageTransitionEvent) {
      if (e.persisted) loader.hidden = true;
    }
    document.addEventListener("click", navigate);
    window.addEventListener("pageshow", restore);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("click", navigate);
      window.removeEventListener("pageshow", restore);
      unbindSwipe();
      Fancybox.unbind(selector);
      scroll?.destroy();
    };
  }, []);
  return null;
}
