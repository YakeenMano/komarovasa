import type { ComponentType } from "react";

export type Project = {
  slug: string;
  cover: string;
  name: string;
  tags: string[];
  load: () => Promise<{ default: ComponentType }>;
};

// The single list of cases: it drives the home page order, routing
// and the "next project" link (the case after the current one, wrapping around).
export const projects: Project[] = [
  {
    slug: "edem",
    cover: "/work/home-0.webp",
    name: "Едем.РФ",
    tags: ["Рекламная кампания", "ЖД билеты"],
    load: () => import("../pages/edem"),
  },
  {
    slug: "borscht",
    cover: "/work/home-1.webp",
    name: "Borscht Bureau",
    tags: ["Айдентика", "Флорида, США"],
    load: () => import("../pages/borscht"),
  },
  {
    slug: "lumo",
    cover: "/work/lumo-cover.webp",
    name: "LUMO",
    tags: ["Концепт · айдентика и упаковка"],
    load: () => import("../pages/lumo"),
  },
  {
    slug: "target",
    cover: "/work/home-4.webp",
    name: "«ТАРГЕТни миллион!»",
    tags: ["Промодизайн", "Бочкари"],
    load: () => import("../pages/target"),
  },
  {
    slug: "halva",
    cover: "/work/home-3.webp?v=20261217",
    name: "СОВКОМБАНК «Халва»",
    tags: ["Рекламные материалы"],
    load: () => import("../pages/halva"),
  },
];

export function findProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function nextProject(project: Project) {
  return projects[(projects.indexOf(project) + 1) % projects.length];
}

// Gallery ids look like "halva-34": the part before the dash is the case slug.
export function projectOfGallery(id: string) {
  return findProject(id.split("-")[0]);
}
