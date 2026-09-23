import { notFound } from "next/navigation";
import ProjectDetail from "../../components/research/ProjectDetail";
import { projects, getProject } from "../../components/research/researchData";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — Rania Ijaz`,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline, type: "article" },
  };
}

export default function ProjectPage({ params }) {
  const project = getProject(params.slug);
  if (!project) notFound();
  return <ProjectDetail project={project} />;
}
