"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export function SkillBar({ name, width }: { name: string; width: string }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    const bar = barRef.current;
    if (!row || !bar || prefersReducedMotion()) return;

    gsap.set(bar, { width: 0 });
    const trigger = ScrollTrigger.create({
      trigger: row,
      start: "top 90%",
      once: true,
      onEnter: () => gsap.to(bar, { width, duration: 1, ease: "power2.out" }),
    });

    return () => trigger.kill();
  }, [width]);

  return (
    <div ref={rowRef} className="grid grid-cols-[minmax(0,1fr)_120px] items-center gap-4 border-t border-border py-3.5">
      <span className="text-[15.5px] font-semibold">{name}</span>
      <span className="relative h-1.5 bg-border">
        <span ref={barRef} className="absolute inset-y-0 left-0 bg-blue" style={{ width }} />
      </span>
    </div>
  );
}
