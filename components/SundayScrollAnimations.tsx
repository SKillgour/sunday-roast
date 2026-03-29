"use client";

import { useEffect } from "react";

export default function SundayScrollAnimations() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ctx: { revert: () => void } | null = null;

    const init = async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Fade-up reveal for single elements
        const revealEls = document.querySelectorAll<HTMLElement>(".sr-reveal");
        revealEls.forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 40 },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                toggleActions: "play none none none",
              },
            }
          );
        });

        // Staggered reveal for groups
        const staggerGroups: HTMLElement[][] = [];
        const staggerItems = document.querySelectorAll<HTMLElement>(".sr-stagger-item");

        const groupMap = new Map<Element, HTMLElement[]>();
        staggerItems.forEach((item) => {
          const parent = item.parentElement;
          if (!parent) return;
          if (!groupMap.has(parent)) {
            groupMap.set(parent, []);
          }
          groupMap.get(parent)!.push(item);
        });

        groupMap.forEach((items) => {
          staggerGroups.push(items);
        });

        staggerGroups.forEach((group) => {
          if (group.length === 0) return;
          gsap.fromTo(
            group,
            { opacity: 0, y: 48 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              ease: "power3.out",
              stagger: 0.14,
              scrollTrigger: {
                trigger: group[0].parentElement,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      });
    };

    init();

    return () => {
      ctx?.revert();
    };
  }, []);

  return null;
}
