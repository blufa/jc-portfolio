import Link from "next/link";
import { getPortfolioContent } from "@/lib/api/public";

export async function SiteFooter() {
  const content = await getPortfolioContent();
  const { identity, footer } = content;

  return (
    <footer className="border-t border-footer-border bg-ink text-line">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-12 px-5 pb-7 pt-12 nav:px-10 nav:pt-20">
        <div className="grid gap-10 nav:grid-cols-[2fr_1fr_1fr]">
          <div className="col-span-2 flex flex-col gap-3 nav:col-span-1">
            <span className="text-[28px] font-bold leading-[1.1] tracking-tight text-white">{identity.name}</span>
            <span className="max-w-[380px] text-[15px]">{footer.bio}</span>
          </div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-white">Pages</span>
            <Link href="/projets" className="self-start no-underline hover:text-white">
              Projets
            </Link>
            <Link href="/enseignement" className="self-start no-underline hover:text-white">
              Enseignement
            </Link>
            <Link href="/parcours" className="self-start no-underline hover:text-white">
              Parcours
            </Link>
            <Link href="/a-propos" className="self-start no-underline hover:text-white">
              À propos
            </Link>
            <Link href="/travailler" className="self-start no-underline hover:text-white">
              Travailler avec moi
            </Link>
          </div>
          <div className="flex flex-col gap-2.5 text-[15px]">
            <span className="mb-1 text-xs font-bold uppercase tracking-[0.14em] text-white">Contact</span>
            <a href={`tel:${identity.phone.replace(/\s/g, "")}`} className="self-start text-line no-underline hover:text-white">
              {identity.phone}
            </a>
            <a href={`mailto:${identity.email}`} className="self-start text-line no-underline hover:text-white">
              {identity.email}
            </a>
            <a
              href="https://www.blufagroup.com"
              target="_blank"
              rel="noreferrer"
              className="self-start text-line no-underline hover:text-white"
            >
              www.blufagroup.com
            </a>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-footer-border pt-5.5 text-[13px] text-footer-muted">
          <span>{footer.copyright}</span>
          <span>{footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
