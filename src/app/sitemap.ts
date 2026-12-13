import type { MetadataRoute } from "next";
import { listPortfolioProjects } from "@/lib/api/public";
import { SITE_URL } from "@/lib/seo";

const STATIC_ROUTES = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/a-propos", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/parcours", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/projets", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/enseignement", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/travailler", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await listPortfolioProjects();

  const staticEntries = STATIC_ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${SITE_URL}/projets/${project.slug}`,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticEntries, ...projectEntries];
}
