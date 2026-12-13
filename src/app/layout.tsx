import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Schibsted_Grotesk } from "next/font/google";
import { Toaster } from "sonner";
import { getPortfolioContent } from "@/lib/api/public";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { buildMetadata, jsonLdScript, PERSON_JSON_LD, SITE_JSON_LD, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildMetadata("accueil", "/"),
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  icons: { icon: "/blufa-mark.png", apple: "/blufa-mark.png" },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#0068FF",
};

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-schibsted",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
});

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const content = await getPortfolioContent();

  return (
    <html lang="fr">
      <body
        className={`${schibsted.variable} ${jetbrainsMono.variable} flex min-h-screen flex-col`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript([PERSON_JSON_LD, SITE_JSON_LD]) }}
        />
        <SiteHeader identity={content.identity} />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
