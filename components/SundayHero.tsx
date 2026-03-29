"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const HEADING = "Sunday Done Right.";

export default function SundayHero() {
  const wordsRef = useRef<HTMLSpanElement[]>([]);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);

  const words = HEADING.split(" ");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ctx: { revert: () => void } | null = null;

    const init = async () => {
      const { gsap } = await import("gsap");

      ctx = gsap.context(() => {
        if (prefersReduced) {
          gsap.set([...wordsRef.current, eyebrowRef.current, subRef.current, ctasRef.current], {
            opacity: 1,
            y: 0,
          });
          return;
        }

        // Set initial state for all animated elements
        gsap.set(wordsRef.current, { opacity: 0, y: 60 });
        gsap.set(eyebrowRef.current, { opacity: 0, y: 20 });
        gsap.set(subRef.current, { opacity: 0, y: 24 });
        gsap.set(ctasRef.current, { opacity: 0, y: 20 });

        const tl = gsap.timeline({ delay: 0.2 });

        tl.to(eyebrowRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
        });

        tl.to(
          wordsRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.12,
          },
          "-=0.3"
        );

        tl.to(
          subRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
          },
          "-=0.35"
        );

        tl.to(
          ctasRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.3"
        );
      });
    };

    init();

    return () => {
      ctx?.revert();
    };
  }, []);

  return (
    <section className="sr-hero" aria-label="Hero">
      <Image
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1800&auto=format&fit=crop&q=80"
        alt="A beautifully presented Sunday roast dinner with all the trimmings"
        fill
        priority
        className="sr-hero-img"
        sizes="100vw"
      />
      <div className="sr-hero-overlay" aria-hidden="true" />

      <div className="container">
        <div className="sr-hero-content">
          <p className="sr-hero-eyebrow" ref={eyebrowRef}>
            Palmerston North &bull; Every Sunday from 11:30am
          </p>

          <h1 className="sr-hero-heading" aria-label={HEADING}>
            {words.map((word, i) => (
              <span
                key={i}
                className="word"
                ref={(el) => {
                  if (el) wordsRef.current[i] = el;
                }}
                aria-hidden="true"
              >
                {word}
              </span>
            ))}
          </h1>

          <p className="sr-hero-sub" ref={subRef}>
            Proper British roast served fresh every week at 112 Broadway Avenue. Slow-roasted meats, crisp potatoes, Yorkshire puddings straight from the oven.
          </p>

          <div className="sr-hero-ctas" ref={ctasRef}>
            <Link href="/menu" className="sr-btn-primary">
              View Our Menu
            </Link>
            <Link href="/contact" className="sr-btn-ghost">
              Book a Table
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
