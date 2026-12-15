import Halva from "../pages/halva";
import Edem from "../pages/edem";
import Borscht from "../pages/borscht";
import Target from "../pages/target";
import Lumo from "../pages/lumo";
export const projects = [
  {
    slug: "edem",
    cover: "/work/home-0.webp",
    name: "Едем.РФ",
    tags: ["Рекламная кампания", "ЖД билеты"],
    Page: Edem,
  },
  {
    slug: "borscht",
    cover: "/work/home-1.webp",
    name: "Borscht Bureau",
    tags: ["Айдентика", "Флорида, США"],
    Page: Borscht,
  },
  {
    slug: "lumo",
    cover: "/work/lumo-cover.webp",
    name: "LUMO",
    tags: ["Концепт · айдентика и упаковка"],
    Page: Lumo,
  },
  {
    slug: "target",
    cover: "/work/home-4.webp",
    name: "«ТАРГЕТни миллион!»",
    tags: ["Промодизайн", "Бочкари"],
    Page: Target,
  },
  {
    slug: "halva",
    cover: "/work/home-3.webp",
    name: "СОВКОМБАНК «Халва»",
    tags: ["Рекламные материалы"],
    Page: Halva,
  },
];
