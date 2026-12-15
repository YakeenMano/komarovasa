import { PageEffects } from "./PageEffects";
import "@fontsource-variable/manrope";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "./styles.css";
import { createRoot } from "react-dom/client";
import { Header, Footer } from "../widgets/Layout";
import { Home } from "../pages/home";
import { projects } from "./projects";
const order = ["halva", "edem", "borscht", "target", "lumo"];
const slug = location.pathname.split("/")[1];
const current = projects.find((p) => p.slug === slug);
const next = projects.find(
  (p) => p.slug === order[(order.indexOf(slug) + 1) % order.length],
)!;
if (current) {
  document.title = current.name + " — Софья Комарова";
}
createRoot(document.getElementById("root")!).render(
  <>
    <Header project={!!current} />
    {current ? (
      <main className="project max-w-[944px] mx-auto px-[22px] pb-10">
        <current.Page />
        <a
          className="flex justify-between bg-zinc-100 p-4 rounded-[10px] text-[17px] leading-[1.3] min-h-[62px] items-center"
          href={"/" + next.slug}
        >
          <span>
            <span className="next-label">Следующий проект</span>
            <span className="desktop-only"> · </span>
            {next.name}
          </span>
          <span>→</span>
        </a>
      </main>
    ) : (
      <Home projects={projects} />
    )}
    <Footer />
    <PageEffects />
  </>,
);
