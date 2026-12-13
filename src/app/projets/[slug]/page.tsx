import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPortfolioProject, listPortfolioProjects, toAssetUrl } from "@/lib/api/public";
import { ProjectMark } from "@/components/content/project-mark";
import { ProjectVisual } from "@/components/content/project-visual";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPortfolioProject(slug);
  if (!project) return {};
  return buildMetadata("projets", `/projets/${slug}`, {
    title: `${project.name} | Projets, Jean Claude Camara`,
    description: project.ctx,
    image: project.img ? toAssetUrl(project.img) : undefined,
  });
}

export default async function ProjetDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const projects = await listPortfolioProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Projets", `${SITE_URL}/projets`],
    [project.name, `${SITE_URL}/projets/${slug}`],
  ]);
  const creativeWork = {
    "@type": "CreativeWork",
    name: project.name,
    description: project.ctx,
    creator: { "@id": `${SITE_URL}/#person` },
    image: project.img ? toAssetUrl(project.img) : undefined,
    dateCreated: project.period,
  };

  return (
    <article className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 py-[clamp(32px,5vw,64px)] pb-[clamp(56px,8vw,104px)] nav:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb, creativeWork]) }}
      />
      <Link href="/projets" className="font-mono text-[13px] text-muted no-underline hover:text-blue">
        ← Projets
      </Link>
      <div className="flex max-w-[960px] flex-col gap-4.5">
        <span className="font-mono text-[13px] text-blue">
          {project.period} · {project.org}
        </span>
        <h1 className="m-0 text-[clamp(38px,6vw,72px)] font-extrabold leading-none tracking-tight">{project.name}</h1>
        <span className="text-[20px] font-semibold text-muted">{project.role}</span>
      </div>

      {project.kind === "perso" ? (
        <div className="grid gap-6 nav:grid-cols-2">
          <ProjectVisual
            slug={project.slug}
            name={project.name}
            img={project.img}
            className="aspect-[16/10] border border-ink"
          />
          <ProjectMark slug={`${project.slug}-2`} name={project.name} className="aspect-[16/10] border border-ink" />
        </div>
      ) : null}

      <div className="grid gap-10 nav:grid-cols-2 nav:gap-20">
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-2.5 border-t-2 border-ink pt-4">
            <span className="text-[13px] font-bold uppercase tracking-[0.14em]">Contexte</span>
            <p className="m-0 text-[18px]">{project.ctx}</p>
          </div>
          {project.tech.length > 0 ? (
            <div className="flex flex-col gap-2.5 border-t-2 border-ink pt-4">
              <span className="text-[13px] font-bold uppercase tracking-[0.14em]">Technologies</span>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span key={t} className="bg-bg-light px-2.5 py-1.5 font-mono text-[12.5px]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
          {project.link && project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="self-start bg-blue px-6 py-3.5 font-bold text-white no-underline hover:bg-ink"
            >
              {project.link} ↗
            </a>
          ) : null}
        </div>
        {project.bullets.length > 0 ? (
          <div className="flex flex-col gap-2.5 border-t-2 border-ink pt-4">
            <span className="mb-1.5 text-[13px] font-bold uppercase tracking-[0.14em]">Activités</span>
            {project.bullets.map((bullet) => (
              <div key={bullet} className="grid grid-cols-[20px_minmax(0,1fr)] gap-2 border-b border-border py-2.5 text-[16px]">
                <span className="font-bold text-blue">→</span>
                <span>{bullet}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div className="flex flex-wrap justify-between gap-4 border-t border-border pt-6">
        <Link href={`/projets/${prev.slug}`} className="font-bold no-underline hover:text-blue">
          ← {prev.name}
        </Link>
        <Link href={`/projets/${next.slug}`} className="font-bold no-underline hover:text-blue">
          {next.name} →
        </Link>
      </div>
    </article>
  );
}
