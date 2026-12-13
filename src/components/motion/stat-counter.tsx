"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";

export function StatCounter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+)(.*)$/);
    if (!el || !match || prefersReducedMotion()) {
      setDisplay(value);
      return;
    }

    const [, prefix, digits, suffix] = match;
    const target = parseInt(digits, 10);
    setDisplay(`${prefix}0${suffix}`);
    const counter = { val: 0 };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          val: target,
          duration: 1.2,
          ease: "power2.out",
          onUpdate: () => setDisplay(`${prefix}${Math.round(counter.val)}${suffix}`),
        });
      },
    });

    return () => trigger.kill();
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
