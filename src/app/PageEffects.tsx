import { useLayoutEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

const viewerLink = 'a[data-fancybox="case"]';
const loadViewer = () => import("../shared/viewer");

// Images that are visible on the first screen: the loader waits only for them.
function firstScreenImages() {
  return Array.from(document.images).filter((img) => {
    const rect = img.getBoundingClientRect();
    return (
      rect.width > 0 &&
      rect.bottom > 0 &&
      rect.top < innerHeight &&
      rect.right > 0 &&
      rect.left < innerWidth
    );
  });
}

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
    const loader = document.getElementById("loader")!;

    // Jump to the anchor while the loader still covers the page,
    // so the images we wait for are the ones the visitor will see.
    const target = location.hash
      ? document.getElementById(decodeURIComponent(location.hash.slice(1)))
      : null;
    target?.scrollIntoView({ behavior: "instant" });
    Promise.allSettled([
      document.fonts.ready,
      ...firstScreenImages().map((img) => img.decode()),
    ]).then(() => {
      window.revealPage();
      scroll?.resize();
      // Warm up the viewer chunk so the first tap on a photo opens it at once.
      if (document.querySelector(viewerLink)) {
        if ("requestIdleCallback" in window) requestIdleCallback(loadViewer);
        else setTimeout(loadViewer, 1500);
      }
    });

    function onClick(e: MouseEvent) {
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
      if (!link) return;
      if (link.matches(viewerLink)) {
        e.preventDefault();
        loadViewer().then(({ openViewer }) =>
          openViewer(link, {
            reduced,
            onOpen: () => scroll?.stop(),
            onClose: () => scroll?.start(),
          }),
        );
        return;
      }
      if (
        link.target ||
        link.hasAttribute("download") ||
        link.origin !== location.origin ||
        link.pathname === location.pathname
      )
        return;
      loader.classList.remove("is-hidden");
    }
    function restore(e: PageTransitionEvent) {
      if (e.persisted) loader.classList.add("is-hidden");
    }
    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", restore);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", restore);
      scroll?.destroy();
    };
  }, []);
  return null;
}
