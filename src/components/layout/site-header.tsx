"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { IdentitySection } from "@/lib/types/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

const NAV = [
  { label: "Projets", href: "/projets" },
  { label: "Enseignement", href: "/enseignement" },
  { label: "Parcours", href: "/parcours" },
  { label: "À propos", href: "/a-propos" },
];

export function SiteHeader({ identity }: { identity: IdentitySection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  function openMenu() {
    setMounted(true);
    setMobileOpen(true);
  }

  function closeMenu() {
    setMobileOpen(false);
    if (prefersReducedMotion()) setMounted(false);
  }

  useEffect(() => {
    const panel = panelRef.current;
    if (!mounted || !panel || prefersReducedMotion()) return;

    const items = panel.querySelectorAll<HTMLElement>("[data-menu-item]");

    if (mobileOpen) {
      gsap.fromTo(
        panel,
        { height: 0, opacity: 0 },
        { height: "auto", opacity: 1, duration: 0.35, ease: "power2.out" },
      );
      gsap.fromTo(
        items,
        { opacity: 0, y: -8 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, delay: 0.1, ease: "power2.out" },
      );
    } else {
      gsap.to(panel, {
        height: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => setMounted(false),
      });
    }
  }, [mobileOpen, mounted]);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3.5 nav:px-10">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <span className="group relative flex h-10.5 w-10.5 items-center justify-center bg-ink p-2 transition-transform duration-300 hover:-rotate-3">
            <Image src="/blufa-mark.png" alt="" width={48} height={48} className="h-full w-full object-contain" />
            <span className="absolute -right-1 -bottom-1 h-3 w-3 bg-blue transition-transform duration-300 group-hover:scale-125" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold tracking-tight text-ink">{identity.name}</span>
            <span className="font-mono text-[11.5px] text-muted">{identity.title}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1.5 nav:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`px-3.5 py-2 text-[15px] font-semibold no-underline transition-colors duration-200 hover:text-blue ${
                isActive(item.href) ? "border-b-2 border-blue text-blue" : "border-b-2 border-transparent text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/travailler"
            className="ml-3 bg-blue px-5 py-3 text-sm font-bold text-white no-underline transition-colors duration-200 hover:bg-ink"
          >
            Travailler avec moi
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={mobileOpen}
          onClick={openMenu}
          className="flex h-12 w-12 items-center justify-center border border-border nav:hidden"
        >
          <Menu className="h-5.5 w-5.5" />
        </button>
      </div>

      {mounted ? (
        <div ref={panelRef} className="flex flex-col overflow-hidden border-t border-border bg-white px-5 pb-6 pt-2">
          <div className="flex justify-end py-2">
            <button
              type="button"
              aria-label="Fermer le menu"
              onClick={closeMenu}
              className="flex h-10 w-10 items-center justify-center"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          {[...NAV, { label: "Travailler avec moi", href: "/travailler" }, { label: "Contact", href: "/contact" }].map(
            (item) => (
              <Link
                key={item.href}
                href={item.href}
                data-menu-item
                onClick={closeMenu}
                className={`flex items-center justify-between border-b border-border py-4 text-lg font-bold no-underline ${
                  isActive(item.href) ? "text-blue" : "text-ink"
                }`}
              >
                {item.label}
                <span className="text-blue">→</span>
              </Link>
            ),
          )}
        </div>
      ) : null}
    </header>
  );
}
