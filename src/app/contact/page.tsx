import type { Metadata } from "next";
import { getPortfolioContent } from "@/lib/api/public";
import { ContactForm } from "@/components/content/contact-form";
import { breadcrumbJsonLd, buildMetadata, jsonLdScript, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("contact", "/contact");

export default async function ContactPage() {
  const content = await getPortfolioContent();
  const { contactPage, identity } = content;
  const breadcrumb = breadcrumbJsonLd([
    ["Accueil", `${SITE_URL}/`],
    ["Contact", `${SITE_URL}/contact`],
  ]);

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript([breadcrumb]) }} />
    <section className="mx-auto grid max-w-[1240px] gap-14 px-5 py-[clamp(40px,7vw,88px)] pb-[clamp(64px,8vw,112px)] nav:grid-cols-2 nav:gap-22 nav:px-10">
      <div className="flex flex-col gap-7">
        <span className="font-mono text-[13px] text-blue">{contactPage.kicker}</span>
        <h1 className="m-0 text-[clamp(46px,7vw,88px)] font-extrabold leading-[0.98] tracking-tight">
          {contactPage.title}
        </h1>
        <div className="mt-2 flex flex-col">
          <div className="flex flex-col gap-0.5 border-t border-border py-4">
            <span className="font-mono text-xs text-muted">Téléphone / WhatsApp</span>
            <a href={`tel:${identity.phone.replace(/\s/g, "")}`} className="text-xl font-bold text-ink hover:text-blue">
              {identity.phone}
            </a>
          </div>
          <div className="flex flex-col gap-0.5 border-t border-border py-4">
            <span className="font-mono text-xs text-muted">E-mail</span>
            <a href={`mailto:${identity.email}`} className="text-xl font-bold text-ink hover:text-blue">
              {identity.email}
            </a>
          </div>
          <div className="flex flex-col gap-0.5 border-t border-border py-4">
            <span className="font-mono text-xs text-muted">Localisation</span>
            <span className="text-xl font-bold">{identity.location}</span>
          </div>
          <div className="flex flex-col gap-0.5 border-y border-border py-4">
            <span className="font-mono text-xs text-muted">Entreprise</span>
            <a
              href="https://www.blufagroup.com"
              target="_blank"
              rel="noreferrer"
              className="text-xl font-bold text-ink hover:text-blue"
            >
              www.blufagroup.com ↗
            </a>
          </div>
        </div>
      </div>
      <div className="border-t-[3px] border-blue bg-bg-light p-[clamp(24px,4vw,44px)]">
        <ContactForm />
      </div>
    </section>
    </>
  );
}
