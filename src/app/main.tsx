import { PageEffects } from "./PageEffects";
import "@fontsource-variable/manrope";
import "./styles.css";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { ErrorBoundary } from "./ErrorBoundary";
import { Header, Footer } from "../widgets/Layout";
import { Home, preloadHome } from "../pages/home";
import { findProject, nextProject, projects, type Project } from "./projects";

function ProjectPage({
  project,
  Page,
}: {
  project: Project;
  Page: Awaited<ReturnType<Project["load"]>>["default"];
}) {
  const next = nextProject(project);
  return (
    <main
      id="content"
      className="project max-w-[944px] mx-auto px-[22px] pb-10"
    >
      <Page />
      <a
        className="flex justify-between bg-zinc-100 p-4 rounded-[10px] text-[17px] leading-[1.3] min-h-[62px] items-center"
        href={"/" + next.slug}
      >
        <span>
          <span className="next-label">Следующий проект</span>
          <span className="desktop-only"> · </span>
          {next.name}
        </span>
        <span aria-hidden="true">→</span>
      </a>
    </main>
  );
}

function NotFound() {
  return (
    <main id="content" className="px-6 py-16 text-[17px] leading-[1.4]">
      <h1 className="text-[30px] font-extrabold mb-3">Страница не найдена</h1>
      <a href="/#projects">Посмотреть проекты →</a>
    </main>
  );
}

// Load only the code of the requested page before the first render,
// so the loader stays up until the page is complete.
async function resolvePage(): Promise<{ page: ReactNode; isProject: boolean }> {
  const slug = decodeURIComponent(location.pathname.split("/")[1] ?? "");
  if (!slug) {
    await preloadHome();
    return { page: <Home projects={projects} />, isProject: false };
  }
  const project = findProject(slug);
  if (!project) {
    document.title = "Страница не найдена — Софья Комарова";
    return { page: <NotFound />, isProject: true };
  }
  document.title = project.name + " — Софья Комарова";
  const { default: Page } = await project.load();
  return {
    page: <ProjectPage project={project} Page={Page} />,
    isProject: true,
  };
}

resolvePage()
  .then(({ page, isProject }) =>
    createRoot(document.getElementById("root")!).render(
      <ErrorBoundary>
        <a className="skip-link" href="#content">
          Перейти к содержанию
        </a>
        <Header project={isProject} />
        {page}
        <Footer />
        <PageEffects />
      </ErrorBoundary>,
    ),
  )
  .catch((error) => {
    console.error(error);
    window.revealPage(true);
  });
