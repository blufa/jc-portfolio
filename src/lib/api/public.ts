import { PortfolioContent, PortfolioProject } from "@/lib/types/content";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8090";

const REVALIDATE_SECONDS = 60;

export function toAssetUrl(path: string | null | undefined): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${BASE_URL}${path}`;
}

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, { next: { revalidate: REVALIDATE_SECONDS } });
  if (!res.ok) throw new Error(`Échec de la requête ${path} (${res.status})`);
  return res.json() as Promise<T>;
}

export function getPortfolioContent(): Promise<PortfolioContent> {
  return getJson<PortfolioContent>("/public/portfolio-content");
}

export function listPortfolioProjects(): Promise<PortfolioProject[]> {
  return getJson<PortfolioProject[]>("/public/portfolio-projects");
}

export async function getPortfolioProject(slug: string): Promise<PortfolioProject | null> {
  const res = await fetch(`${BASE_URL}/public/portfolio-projects/${slug}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Échec de la requête portfolio-projects/${slug} (${res.status})`);
  return res.json() as Promise<PortfolioProject>;
}

export async function submitPortfolioContact(input: {
  nom: string;
  email: string;
  sujet: string;
  message: string;
}): Promise<void> {
  const res = await fetch(`${BASE_URL}/public/portfolio-contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!res.ok) throw new Error("Échec de l'envoi du message");
}
