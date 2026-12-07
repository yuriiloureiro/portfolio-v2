import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getProjectBySlug,
  getAllSlugs,
  getNextProject,
} from "@/src/lib/projects";
import CodeBlock from "@/src/components/layout/CodeBlock";
import ProjectHero from "@/src/components/work/ProjectHero";
import ProjectBody from "@/src/components/work/ProjectBody";
import NextProject from "@/src/components/work/NextProject";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Gera páginas estáticas pra todos os projetos
export async function generateStaticParams() {
  return getAllSlugs().map((slug: string) => ({ slug }));
}

// Metadata dinâmica (SEO)
// Metadata dinâmica (SEO)
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found — Yuri Loureiro",
      description: "The project you're looking for was not found.",
    };
  }

  const title = `${project.title} — Yuri Loureiro`;
  const description = project.content.en.tagline;
  const url = `https://www.loureiroyuri.com/work/${slug}`;
  const image = project.thumb.startsWith("http")
    ? project.thumb
    : `https://www.loureiroyuri.com${project.thumb}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title,
      description,
      siteName: "Yuri Loureiro",
      images: [
        {
          url: image,
          width: 1600,
          height: 1200,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(slug);

  return (
    <>
      <CodeBlock
        comment={`case_study / ${project.slug}`}
        startLine={1}
        id="hero"
      >
        <ProjectHero project={project} />
      </CodeBlock>

      <CodeBlock comment="project body" startLine={40} id="body">
        <ProjectBody project={project} />
      </CodeBlock>

      <CodeBlock comment="next project" startLine={120} id="next" compact>
        <NextProject project={nextProject} />
      </CodeBlock>
    </>
  );
}
