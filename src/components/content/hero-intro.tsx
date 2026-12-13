"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { toAssetUrl } from "@/lib/api/public";
import type { HomeSection, IdentitySection } from "@/lib/types/content";

export function HeroIntro({ home, identity }: { home: HomeSection; identity: IdentitySection }) {
  const photoSrc = identity.photoUrl ? toAssetUrl(identity.photoUrl) : "/jean-cutout.png";
  const sectionRef = useRef<HTMLElement>(null);
  const circle1Ref = useRef<HTMLDivElement>(null);
  const circle2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const items = section.querySelectorAll<HTMLElement>("[data-hero-item]");
    const maskLines = section.querySelectorAll<HTMLElement>("[data-mask-reveal]");
    const tl = gsap.timeline({ delay: 0.1 });

    if (maskLines.length) {
      gsap.set(maskLines, { yPercent: 115 });
      tl.to(maskLines, { yPercent: 0, duration: 1.1, ease: "power4.out" });
    }

    gsap.set(items, { opacity: 0, y: 24 });
    tl.to(
      items,
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: "power3.out" },
      maskLines.length ? "-=0.7" : 0,
    );
    const intro = tl;

    const parallax = [circle1Ref.current, circle2Ref.current]
      .filter((el): el is HTMLDivElement => Boolean(el))
      .map((el, i) =>
        gsap.to(el, {
          y: i === 0 ? 60 : -40,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
        }),
      );

    return () => {
      intro.kill();
      parallax.forEach((t) => t.scrollTrigger?.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-hidden">
      <div
        ref={circle1Ref}
        className="pointer-events-none absolute -top-[140px] right-[-120px] h-[560px] w-[560px] rounded-full border border-blue bg-pale-2 opacity-45"
      />
      <div
        ref={circle2Ref}
        className="pointer-events-none absolute -top-10 right-10 h-[360px] w-[360px] rounded-full border border-blue bg-[#CFE0FF] opacity-40"
      />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-14 px-5 py-[clamp(48px,8vw,96px)] nav:grid-cols-2 nav:gap-18 nav:px-10">
        <div className="flex flex-col gap-7.5">
          <span data-hero-item className="flex items-center gap-3 font-mono text-[13px] text-blue">
            <span className="h-0.5 w-8 bg-blue" />
            {home.kicker}
          </span>
          <h1 className="m-0 overflow-hidden text-[clamp(44px,7.4vw,92px)] font-extrabold leading-[0.98] tracking-tight">
            <span data-mask-reveal className="block">
              {home.heroTitleLine1} <span className="text-blue">{home.heroTitleHighlight}</span>
            </span>
          </h1>
          <p data-hero-item className="m-0 max-w-[560px] text-[clamp(18px,2vw,21px)] text-muted">
            {home.heroDescription}
          </p>
          <div data-hero-item className="flex flex-wrap gap-3">
            <Link
              href="/projets"
              className="bg-ink px-7 py-4 text-[15px] font-bold text-white no-underline hover:bg-blue"
            >
              {home.ctaPrimary}
            </Link>
            <Link
              href="/contact"
              className="border border-ink px-7 py-[15px] text-[15px] font-bold text-ink no-underline hover:bg-ink hover:text-white"
            >
              {home.ctaSecondary}
            </Link>
          </div>
        </div>
        <div data-hero-item className="relative mx-auto w-full max-w-[520px] justify-self-center pb-7 pl-7">
          <div className="absolute bottom-0 left-0 h-[82%] w-[78%] bg-blue" />
          <div className="relative aspect-[4/5] overflow-hidden bg-bg-light">
            <Image
              src={photoSrc}
              alt="Jean Claude Camara"
              fill
              priority
              sizes="(min-width: 960px) 520px, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute bottom-0 right-[-8px] bg-white p-3 px-4 font-mono text-[12.5px] leading-[1.5]">
            {home.badgeLine1}
            <br />
            <span className="text-blue">{home.badgeLine2}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
