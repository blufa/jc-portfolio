"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { PortfolioProject } from "@/lib/types/content";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export function ParcoursTimeline({ jobs }: { jobs: PortfolioProject[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line || prefersReducedMotion()) return;

    const triggers: ScrollTrigger[] = [];

    gsap.set(line, { scaleY: 0, transformOrigin: "top" });
    triggers.push(
      ScrollTrigger.create({
        trigger: container,
        start: "top 70%",
        end: "bottom 70%",
        scrub: true,
        onUpdate: (self) => gsap.set(line, { scaleY: self.progress }),
      }),
    );

    container.querySelectorAll<HTMLElement>("[data-timeline-item]").forEach((item) => {
      const dot = item.querySelector<HTMLElement>("[data-timeline-dot]");
      const content = item.querySelectorAll<HTMLElement>("[data-timeline-content]");
      gsap.set(content, { opacity: 0, y: 20 });
      triggers.push(
        ScrollTrigger.create({
          trigger: item,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(content, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: "power3.out" });
            if (dot) gsap.to(dot, { backgroundColor: "#0068ff", boxShadow: "0 0 0 2px #0068FF", duration: 0.4 });
          },
        }),
      );
    });

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <div ref={containerRef} className="relative flex flex-col">
      <div className="absolute bottom-2.5 left-[7px] top-2.5 w-0.5 bg-border" />
      <div ref={lineRef} className="absolute bottom-2.5 left-[7px] top-2.5 w-0.5 bg-blue" />
      {jobs.map((job, index) => (
        <div
          key={job.slug}
          data-timeline-item
          className="relative grid grid-cols-[16px_minmax(0,1fr)] gap-0 pb-14 nav:gap-12"
        >
          <span
            data-timeline-dot={index > 0 ? true : undefined}
            className={`relative mt-2 h-4 w-4 border-[3px] border-white ${
              index === 0 ? "bg-blue shadow-[0_0_0_2px_#0068FF]" : "bg-ink shadow-[0_0_0_2px_#111A27]"
            }`}
          />
          <div className="grid gap-5 nav:grid-cols-2 nav:gap-14">
            <div data-timeline-content className="flex flex-col gap-2">
              <span className="font-mono text-[13px] text-blue">{job.period}</span>
              <span className="text-[clamp(24px,2.6vw,30px)] font-extrabold leading-[1.15] tracking-tight">
                {job.role}
              </span>
              <span className="text-[17px] font-bold">{job.org}</span>
              <Link
                href={`/projets/${job.slug}`}
                className="mt-2 self-start font-bold text-[14.5px] text-blue no-underline hover:text-ink"
              >
                Détail du projet →
              </Link>
            </div>
            <div data-timeline-content className="flex flex-col gap-3.5">
              <span className="font-bold text-[16px]">{job.name}</span>
              <span className="text-[15.5px] italic text-muted">{job.ctx}</span>
              <div className="flex flex-wrap gap-1.5">
                {job.tech.map((t) => (
                  <span key={t} className="bg-bg-light px-2.5 py-1.5 font-mono text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
