"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function SundayHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav ref={navRef} className={`sr-nav${scrolled ? " scrolled" : ""}`} aria-label="Main navigation">
      <div className="sr-nav-inner">
        <Link href="/" className="sr-nav-logo" aria-label="Sunday Roast home">
          Sunday <span>Roast</span>
        </Link>

        <button
          className="sr-nav-hamburger"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <ul className={`sr-nav-links${menuOpen ? " open" : ""}`} role="list">
          <li>
            <Link href="/" className="sr-nav-link" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/menu" className="sr-nav-link" onClick={() => setMenuOpen(false)}>
              Menu
            </Link>
          </li>
          <li>
            <Link href="/contact" className="sr-nav-link" onClick={() => setMenuOpen(false)}>
              Contact
            </Link>
          </li>
          <li>
            <Link href="/contact" className="sr-nav-cta" onClick={() => setMenuOpen(false)}>
              Book a Table
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
