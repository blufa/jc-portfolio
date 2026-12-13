import type { Metadata } from "next";
import Link from "next/link";
import { getPortfolioContent, listPortfolioProjects } from "@/lib/api/public";
import { ProjectVisual } from "@/components/content/project-visual";
import { Reveal } from "@/components/motion/reveal";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("projets", "/projets");

export default async function ProjetsPage() {
  const [content, projects] = await Promise.all([getPortfolioContent(), listPortfolioProjects()]);
  const { projetsPage } = content;
  const perso = projects.filter((p) => p.kind === "perso");
  const pro = projects.filter((p) => p.kind === "pro").slice(0, 4);
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Projets", `${SITE_URL}/projets`],
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
      <Reveal
        className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 pb-8 pt-[clamp(40px,7vw,88px)] nav:px-10"
        childSelector="[data-reveal-item]"
      >
        <span data-reveal-item className="font-mono text-[13px] text-blue">
          {projetsPage.kicker}
        </span>
        <h1 data-reveal-item className="m-0 text-[clamp(46px,7vw,88px)] font-extrabold leading-[0.98] tracking-tight">
          {projetsPage.title}
        </h1>
      </Reveal>

      <section className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 pb-[clamp(48px,6vw,80px)] nav:px-10">
        <span className="w-fit border-b-2 border-ink pb-2.5 text-[13px] font-bold uppercase tracking-[0.14em]">
          {projetsPage.labelPerso}
        </span>
        <Reveal className="flex flex-col gap-14" childSelector="[data-reveal-item]">
          {perso.map((project) => (
            <Link
              key={project.slug}
              href={`/projets/${project.slug}`}
              data-reveal-item
              className="grid items-center gap-7 no-underline hover:opacity-95 nav:grid-cols-2 nav:gap-12"
            >
              <ProjectVisual
                slug={project.slug}
                name={project.name}
                img={project.img}
                className="aspect-[16/10] border border-ink"
              />
              <div className="flex flex-col gap-3.5">
                <span className="font-mono text-[13px] text-blue">
                  {project.name} · {project.period}
                </span>
                <span className="text-[clamp(28px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-tight text-ink">
                  {project.name}
                </span>
                <span className="font-bold text-muted">{project.role}</span>
                <span className="text-[16px] text-muted">{project.ctx}</span>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span key={t} className="bg-bg-light px-2.5 py-1.5 font-mono text-xs">
                      {t}
                    </span>
                  ))}
                </div>
                <span className="font-bold text-blue">Voir le projet →</span>
              </div>
            </Link>
          ))}
        </Reveal>
      </section>

      <section className="bg-bg-light">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-[clamp(48px,6vw,88px)] nav:px-10">
          <span className="mb-3 w-fit border-b-2 border-ink pb-2.5 text-[13px] font-bold uppercase tracking-[0.14em]">
            {projetsPage.labelPro}
          </span>
          <Reveal className="contents" childSelector="[data-reveal-item]">
            {pro.map((project) => (
              <Link
                key={project.slug}
                href={`/projets/${project.slug}`}
                data-reveal-item
                className="flex flex-col gap-2 border-b border-border-2 py-5.5 no-underline hover:bg-pale-2 nav:grid nav:grid-cols-[minmax(0,150px)_minmax(0,1fr)_auto] nav:items-baseline nav:gap-5"
              >
                <span className="flex items-center justify-between gap-3 nav:contents">
                  <span className="font-mono text-[12.5px] text-blue nav:order-1">{project.org}</span>
                  <span className="font-bold text-blue nav:order-3 nav:pr-2">→</span>
                </span>
                <span className="flex flex-col gap-0.5 nav:order-2">
                  <span className="text-[20px] font-bold leading-[1.3] tracking-tight text-ink">{project.name}</span>
                  <span className="text-[14.5px] text-muted">
                    {project.role} · {project.period}
                  </span>
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
