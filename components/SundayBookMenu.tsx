"use client";

import { useState } from "react";
import Link from "next/link";

type MenuItem = {
  name: string;
  desc: string;
  price: string;
  featured?: boolean;
  tag?: string;
};

const spreads = [
  {
    id: "welcome",
    left: {
      type: "welcome" as const,
    },
    right: {
      type: "items" as const,
      heading: "Starters",
      subheading: "To begin",
      items: [
        { name: "Soup of the Day", desc: "Made fresh each Sunday. Ask your server for today's selection. Served with a warm dinner roll.", price: "$12" },
        { name: "Prawn Cocktail", desc: "Chilled New Zealand prawns, classic Marie Rose, shredded iceberg, brown bread.", price: "$16" },
        { name: "Garlic Mushrooms on Toast", desc: "Field mushrooms in a garlic, thyme and cream sauce on thick sourdough toast.", price: "$14" },
        { name: "Bread and Butter", desc: "A basket of warm white and granary rolls with proper salted butter.", price: "$7" },
      ] as MenuItem[],
    },
  },
  {
    id: "roasts",
    left: {
      type: "items" as const,
      heading: "The Roasts",
      subheading: "All mains served with the full trimmings",
      items: [
        { name: "Slow-Roasted Rib-Eye Beef", tag: "House Favourite", desc: "Dry-aged rib-eye, roasted low and slow overnight. Served medium-rare with a red wine and bone marrow jus poured tableside.", price: "$38", featured: true },
        { name: "Herb-Crusted Leg of Lamb", tag: "New Zealand Lamb", desc: "Whole leg rubbed with rosemary, garlic and Dijon mustard. Roasted until the crust is deep amber and the meat pulls in long, tender shreds.", price: "$36" },
        { name: "Free-Range Roast Chicken (Half)", tag: "Free-Range Poultry", desc: "Half a free-range bird, butter-basted under the skin with fresh thyme and lemon zest. Crisp skin, juicy right through.", price: "$28" },
      ] as MenuItem[],
    },
    right: {
      type: "items" as const,
      heading: "The Roasts",
      subheading: "Continued",
      items: [
        { name: "Roast Belly of Pork with Crackle", tag: "The Other White Meat", desc: "Slow-roasted pork belly with a thick layer of proper crackling. Served with house-made apple sauce and sage stuffing.", price: "$34" },
        { name: "Mushroom and Chestnut Wellington", tag: "Vegetarian", desc: "Portobello mushrooms, roasted chestnuts, caramelised onions and spinach wrapped in buttery puff pastry. With a rich mushroom gravy.", price: "$30" },
      ] as MenuItem[],
      note: "Every main includes: roast potatoes cooked in beef dripping, seasonal vegetables, one freshly baked Yorkshire pudding and unlimited house gravy.",
    },
  },
  {
    id: "sides-desserts",
    left: {
      type: "items" as const,
      heading: "Sides",
      subheading: "Something extra",
      items: [
        { name: "Extra Yorkshire Pudding", desc: "One more, freshly baked. You know you want it.", price: "$5" },
        { name: "Roast Potatoes (extra)", desc: "Done in beef dripping until properly golden and crunchy.", price: "$7" },
        { name: "Cauliflower Cheese", desc: "Whole roasted florets in a sharp cheddar sauce, bubbled under the grill.", price: "$9" },
        { name: "Honey-Glazed Carrots", desc: "Chantenay carrots slow-roasted with butter, honey and thyme.", price: "$7" },
        { name: "Sage and Onion Stuffing", desc: "Classic British stuffing, baked in the tin. Crisp on the outside, soft within.", price: "$6" },
      ] as MenuItem[],
    },
    right: {
      type: "closing" as const,
      items: [
        { name: "Sticky Toffee Pudding with Custard", desc: "Warm date sponge, house-made toffee sauce, proper poured custard.", price: "$14" },
        { name: "Apple and Blackberry Crumble", desc: "Bramley apples and fresh blackberries under a thick oat and brown sugar crumble.", price: "$13" },
        { name: "Pavlova with Cream and Berries", desc: "Crisp meringue, whipped cream, seasonal fresh berries, icing sugar.", price: "$12" },
        { name: "Cheese Board with Crackers", desc: "Three cheeses, water crackers, quince paste and walnuts.", price: "$16" },
      ] as MenuItem[],
    },
  },
];

const spreadLabels = ["Welcome", "The Roasts", "Sides & Desserts"];

export default function SundayBookMenu() {
  const [spread, setSpread] = useState(0);

  return (
    <>
      <style>{`
        .sr-book-wrap {
          background-color: var(--color-primary);
          padding: 4rem 0 5rem;
          min-height: 80vh;
        }
        .sr-book-label {
          text-align: center;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--color-accent);
          margin-bottom: 2.5rem;
        }
        .sr-book {
          display: grid;
          grid-template-columns: 1fr 6px 1fr;
          max-width: 960px;
          margin: 0 auto;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(0,0,0,0.55), 0 8px 24px rgba(0,0,0,0.3);
        }
        .sr-book-page {
          background-color: var(--color-bg);
          padding: 3rem 3rem 2.5rem;
          min-height: 580px;
          position: relative;
          display: flex;
          flex-direction: column;
        }
        .sr-book-page--left {
          border-radius: var(--radius-lg) 0 0 var(--radius-lg);
          box-shadow: inset -8px 0 16px -8px rgba(0,0,0,0.12);
        }
        .sr-book-page--right {
          border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
          box-shadow: inset 8px 0 16px -8px rgba(0,0,0,0.12);
        }
        .sr-book-spine {
          background: linear-gradient(to right, #0d160a, #1e2d1a, #0d160a);
          flex-shrink: 0;
          position: relative;
        }
        .sr-book-spine::before {
          content: '';
          position: absolute;
          inset: 0 1px;
          background: linear-gradient(to right, rgba(196,147,63,0.3), rgba(196,147,63,0.6), rgba(196,147,63,0.3));
        }

        /* Welcome page */
        .sr-welcome-page {
          justify-content: center;
          align-items: center;
          text-align: center;
          background-color: var(--color-surface);
        }
        .sr-welcome-crest {
          width: 56px;
          height: 56px;
          margin: 0 auto 1.5rem;
          border: 2px solid var(--color-accent);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .sr-welcome-crest::after {
          content: '';
          width: 28px;
          height: 28px;
          border: 1px solid var(--color-accent);
          border-radius: 50%;
        }
        .sr-welcome-name {
          font-family: var(--font-heading);
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          font-weight: 400;
          font-style: italic;
          color: var(--color-primary);
          line-height: 1.2;
          margin-bottom: 0.5rem;
        }
        .sr-welcome-sub {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-accent);
          display: block;
          margin-bottom: 2rem;
        }
        .sr-welcome-rule {
          width: 40px;
          height: 1px;
          background: var(--color-accent);
          margin: 0 auto 1.5rem;
        }
        .sr-welcome-text {
          font-size: 0.875rem;
          color: var(--color-text-muted);
          line-height: 1.7;
          max-width: 260px;
          margin: 0 auto 2rem;
        }
        .sr-welcome-hours {
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--color-primary);
        }
        .sr-page-num {
          position: absolute;
          bottom: 1.25rem;
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: var(--color-text-muted);
        }
        .sr-page-num--left { left: 3rem; }
        .sr-page-num--right { right: 3rem; }

        /* Section heading */
        .sr-page-heading {
          font-family: var(--font-heading);
          font-size: clamp(1.2rem, 2vw, 1.6rem);
          font-weight: 400;
          font-style: italic;
          color: var(--color-primary);
          line-height: 1.2;
        }
        .sr-page-subheading {
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--color-accent);
          display: block;
          margin-bottom: 0.5rem;
        }
        .sr-page-rule {
          height: 1px;
          background: linear-gradient(to right, var(--color-accent), transparent);
          margin: 1rem 0 1.5rem;
        }

        /* Menu items on page */
        .sr-page-items { flex: 1; }
        .sr-page-item {
          padding: 0.7rem 0;
          border-bottom: 1px solid rgba(30,45,26,0.07);
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 0.75rem;
          align-items: start;
        }
        .sr-page-item:last-child { border-bottom: none; }
        .sr-page-item-tag {
          font-size: 0.65rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--color-accent);
          display: block;
          margin-bottom: 0.2rem;
        }
        .sr-page-item-name {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--color-text);
          margin-bottom: 0.2rem;
        }
        .sr-page-item--featured .sr-page-item-name {
          font-size: 1rem;
        }
        .sr-page-item-desc {
          font-size: 0.775rem;
          color: var(--color-text-muted);
          line-height: 1.5;
        }
        .sr-page-item-price {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--color-accent);
          white-space: nowrap;
          padding-top: 1px;
        }
        .sr-page-note {
          font-size: 0.75rem;
          color: var(--color-text-muted);
          font-style: italic;
          line-height: 1.6;
          margin-top: 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid rgba(30,45,26,0.08);
        }

        /* Closing page */
        .sr-closing-page-heading {
          font-family: var(--font-heading);
          font-size: clamp(1.2rem, 2vw, 1.6rem);
          font-weight: 400;
          font-style: italic;
          color: var(--color-primary);
        }
        .sr-closing-note {
          margin-top: auto;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(30,45,26,0.08);
          text-align: center;
        }
        .sr-closing-note-name {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-style: italic;
          color: var(--color-text-muted);
          display: block;
          margin-bottom: 0.875rem;
        }

        /* Navigation */
        .sr-book-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 2rem;
          margin-top: 2.5rem;
        }
        .sr-book-nav-btn {
          background: none;
          border: 1px solid rgba(196,147,63,0.4);
          color: var(--color-accent);
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 0.6rem 1.5rem;
          cursor: pointer;
          border-radius: var(--radius);
          transition: background-color 0.2s, border-color 0.2s;
        }
        .sr-book-nav-btn:hover:not(:disabled) {
          background-color: rgba(196,147,63,0.1);
          border-color: var(--color-accent);
        }
        .sr-book-nav-btn:disabled {
          opacity: 0.25;
          cursor: default;
        }
        .sr-book-dots {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }
        .sr-book-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background-color: rgba(196,147,63,0.3);
          border: none;
          cursor: pointer;
          padding: 0;
          transition: background-color 0.2s, transform 0.2s;
        }
        .sr-book-dot--active {
          background-color: var(--color-accent);
          transform: scale(1.3);
        }
        .sr-book-chapter {
          text-align: center;
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: rgba(196,147,63,0.7);
          margin-top: 1rem;
        }

        /* CTA after book */
        .sr-book-cta {
          text-align: center;
          padding: 3.5rem 0;
          background-color: var(--color-surface);
        }
        .sr-book-cta-heading {
          font-family: var(--font-heading);
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          font-style: italic;
          font-weight: 400;
          color: var(--color-primary);
          margin-bottom: 0.625rem;
        }
        .sr-book-cta-sub {
          font-size: 0.9375rem;
          color: var(--color-text-muted);
          margin-bottom: 2rem;
        }
        .sr-book-cta-btns {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 700px) {
          .sr-book {
            grid-template-columns: 1fr;
            grid-template-rows: auto 4px auto;
          }
          .sr-book-page--left { border-radius: var(--radius-lg) var(--radius-lg) 0 0; }
          .sr-book-page--right { border-radius: 0 0 var(--radius-lg) var(--radius-lg); }
          .sr-book-spine {
            background: linear-gradient(to bottom, #0d160a, #1e2d1a, #0d160a);
            height: 4px;
          }
          .sr-book-spine::before {
            background: linear-gradient(to bottom, rgba(196,147,63,0.3), rgba(196,147,63,0.6), rgba(196,147,63,0.3));
          }
          .sr-book-page { padding: 2rem 1.5rem; min-height: auto; }
        }
      `}</style>

      <div className="sr-book-wrap">
        <div className="container">
          <p className="sr-book-label">Our Menu</p>

          <div className="sr-book">
            {/* Left page */}
            <div className={`sr-book-page sr-book-page--left${spreads[spread].left.type === "welcome" ? " sr-welcome-page" : ""}`}>
              {spreads[spread].left.type === "welcome" && (
                <>
                  <div className="sr-welcome-crest" aria-hidden="true" />
                  <h2 className="sr-welcome-name">Sunday Roast<br />Palmerston North</h2>
                  <span className="sr-welcome-sub">Est. every Sunday</span>
                  <div className="sr-welcome-rule" aria-hidden="true" />
                  <p className="sr-welcome-text">
                    Every main comes with roast potatoes, seasonal vegetables, a freshly baked Yorkshire pudding and unlimited house gravy. No exceptions.
                  </p>
                  <p className="sr-welcome-hours">Open 11:30am — 4:00pm</p>
                  <span className="sr-page-num sr-page-num--left">I</span>
                </>
              )}

              {spreads[spread].left.type === "items" && (() => {
                const page = spreads[spread].left as typeof spreads[0]["right"] & { type: "items" };
                return (
                  <>
                    <span className="sr-page-subheading">{page.subheading}</span>
                    <h2 className="sr-page-heading">{page.heading}</h2>
                    <div className="sr-page-rule" aria-hidden="true" />
                    <div className="sr-page-items">
                      {(page.items as MenuItem[]).map((item) => (
                        <div key={item.name} className={`sr-page-item${item.featured ? " sr-page-item--featured" : ""}`}>
                          <div>
                            {item.tag && <span className="sr-page-item-tag">{item.tag}</span>}
                            <div className="sr-page-item-name">{item.name}</div>
                            <div className="sr-page-item-desc">{item.desc}</div>
                          </div>
                          <span className="sr-page-item-price">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    {"note" in page && page.note && (
                      <p className="sr-page-note">{page.note as string}</p>
                    )}
                    <span className="sr-page-num sr-page-num--left">{["I", "III", "V"][spread]}</span>
                  </>
                );
              })()}
            </div>

            {/* Spine */}
            <div className="sr-book-spine" aria-hidden="true" />

            {/* Right page */}
            <div className="sr-book-page sr-book-page--right">
              {spreads[spread].right.type === "items" && (() => {
                const page = spreads[spread].right as typeof spreads[0]["right"] & { type: "items" };
                return (
                  <>
                    <span className="sr-page-subheading">{page.subheading}</span>
                    <h2 className="sr-page-heading">{page.heading}</h2>
                    <div className="sr-page-rule" aria-hidden="true" />
                    <div className="sr-page-items">
                      {(page.items as MenuItem[]).map((item) => (
                        <div key={item.name} className={`sr-page-item${item.featured ? " sr-page-item--featured" : ""}`}>
                          <div>
                            {item.tag && <span className="sr-page-item-tag">{item.tag}</span>}
                            <div className="sr-page-item-name">{item.name}</div>
                            <div className="sr-page-item-desc">{item.desc}</div>
                          </div>
                          <span className="sr-page-item-price">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    {"note" in page && page.note && (
                      <p className="sr-page-note">{page.note as string}</p>
                    )}
                    <span className="sr-page-num sr-page-num--right">{["II", "IV", "VI"][spread]}</span>
                  </>
                );
              })()}

              {spreads[spread].right.type === "closing" && (() => {
                const page = spreads[spread].right as { type: "closing"; items: MenuItem[] };
                return (
                  <>
                    <span className="sr-page-subheading">To finish</span>
                    <h2 className="sr-closing-page-heading">Desserts</h2>
                    <div className="sr-page-rule" aria-hidden="true" />
                    <div className="sr-page-items">
                      {page.items.map((item) => (
                        <div key={item.name} className="sr-page-item">
                          <div>
                            <div className="sr-page-item-name">{item.name}</div>
                            <div className="sr-page-item-desc">{item.desc}</div>
                          </div>
                          <span className="sr-page-item-price">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <div className="sr-closing-note">
                      <span className="sr-closing-note-name">Sunday Roast, Palmerston North</span>
                      <Link href="/contact" className="sr-btn-primary" style={{ fontSize: "0.8rem", padding: "12px 24px" }}>
                        Book a Table
                      </Link>
                    </div>
                    <span className="sr-page-num sr-page-num--right">VI</span>
                  </>
                );
              })()}
            </div>
          </div>

          {/* Navigation */}
          <nav className="sr-book-nav" aria-label="Menu navigation">
            <button
              className="sr-book-nav-btn"
              onClick={() => setSpread((s) => Math.max(0, s - 1))}
              disabled={spread === 0}
              aria-label="Previous page"
            >
              Previous
            </button>
            <div className="sr-book-dots">
              {spreads.map((_, i) => (
                <button
                  key={i}
                  className={`sr-book-dot${spread === i ? " sr-book-dot--active" : ""}`}
                  onClick={() => setSpread(i)}
                  aria-label={`Go to ${spreadLabels[i]}`}
                  aria-current={spread === i ? "true" : undefined}
                />
              ))}
            </div>
            <button
              className="sr-book-nav-btn"
              onClick={() => setSpread((s) => Math.min(spreads.length - 1, s + 1))}
              disabled={spread === spreads.length - 1}
              aria-label="Next page"
            >
              Next
            </button>
          </nav>
          <p className="sr-book-chapter">{spreadLabels[spread]}</p>
        </div>
      </div>

      {/* CTA */}
      <section className="sr-book-cta">
        <div className="container">
          <h2 className="sr-book-cta-heading">Join us this Sunday.</h2>
          <p className="sr-book-cta-sub">112 Broadway Avenue, Palmerston North. Kitchen open 11:30am until 4pm.</p>
          <div className="sr-book-cta-btns">
            <Link href="/contact" className="sr-btn-primary">Make a Booking</Link>
            <a href="tel:0635511180" className="sr-btn-ghost-dark">Call 06-355 1180</a>
          </div>
        </div>
      </section>
    </>
  );
}
