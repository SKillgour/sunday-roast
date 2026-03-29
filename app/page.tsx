import Image from "next/image";
import Link from "next/link";
import SundayHero from "@/components/SundayHero";
import SundayScrollAnimations from "@/components/SundayScrollAnimations";

const features = [
  {
    num: "01",
    title: "The Proper Roast Tradition",
    body: "Every cut of meat is slow-roasted for hours before service. We start with the beef on Saturday night so it rests properly by Sunday morning. No shortcuts, no pre-sliced trays. You carve it yourself or we carve it at the pass.",
  },
  {
    num: "02",
    title: "Yorkshire Puddings, Made to Order",
    body: "The batter goes in when you order. Hot fat, rested batter, fierce oven. They come out tall and hollow and slightly crispy at the rim. That is the only acceptable Yorkshire pudding.",
  },
  {
    num: "03",
    title: "Gravy That Actually Tastes Like Something",
    body: "We collect the roasting juices, deglaze the tray with red wine, and build the gravy from scratch every week. It is thick, rich, and deeply savoury. It does not come from a packet.",
  },
];

const plates = [
  {
    tag: "The Crown Jewel",
    name: "Slow-Roasted Rib-Eye Beef",
    desc: "Dry-aged rib-eye roasted low and slow until the centre blushes pink. Served with a red wine jus poured tableside. The one every regular orders without looking at the menu.",
    img: "https://images.unsplash.com/photo-1529694157872-4e0c0f3b238b?w=900&auto=format&fit=crop&q=75",
    alt: "Juicy sliced medium-rare beef being carved on a wooden board",
    size: "large",
  },
  {
    tag: "Sunday Classic",
    name: "Herb-Crusted Leg of Lamb",
    desc: "New Zealand lamb rubbed with rosemary, garlic and Dijon. Roasted until the crust is deep and the meat falls in long tender shreds.",
    img: "https://images.unsplash.com/photo-1577303935007-0d306ee638cf?w=800&auto=format&fit=crop&q=75",
    alt: "Sunday roast feast spread with lamb leg, Yorkshire puddings and sides",
    size: "medium",
  },
  {
    tag: "Light but Satisfying",
    name: "Free-Range Roast Chicken",
    desc: "Half a free-range bird, butter-basted under the skin with thyme and lemon. Crisp on the outside, juicy right to the bone.",
    img: "https://images.unsplash.com/photo-1616401616412-b9fd386f7444?w=800&auto=format&fit=crop&q=75",
    alt: "Golden roast chicken on a plate with an Aga cooker in the background",
    size: "medium",
  },
];

const testimonials = [
  {
    text: "I have been driving from Feilding every Sunday for four months. The beef is genuinely the best roast I have had outside of a Sunday at my nan's in Yorkshire. The gravy alone is worth the trip.",
    name: "Rachel T.",
    location: "Feilding",
    initial: "R",
  },
  {
    text: "Brought my whole family for Dad's birthday. Eight of us, ranging from eight to eighty-two. Everyone left absolutely stuffed and completely happy. The Yorkshire puddings were the size of my fist.",
    name: "Marcus W.",
    location: "Palmerston North",
    initial: "M",
  },
  {
    text: "The lamb was exceptional. Proper pink in the middle, with that herb crust that just shatters when you cut it. Sticky toffee pudding for dessert. We will be back next Sunday.",
    name: "Jo and Craig S.",
    location: "Ashhurst",
    initial: "J",
  },
];

export default function HomePage() {
  return (
    <>
      <SundayHero />
      <SundayScrollAnimations />

      {/* What We Do */}
      <section className="sr-what-we-do" aria-labelledby="wwd-heading">
        <div className="container">
          <div className="sr-wwd-grid">
            <div className="sr-wwd-header sr-reveal">
              <div className="sr-wwd-header-rule" aria-hidden="true" />
              <p className="sr-section-label">The Sunday Standard</p>
              <h2 className="sr-section-heading" id="wwd-heading">
                Three things we refuse to compromise on.
              </h2>
              <p>
                A proper roast is not complicated. But it demands patience, quality ingredients, and the discipline to do the same thing the right way every single week. That is what we do at Sunday Roast on Broadway.
              </p>
            </div>

            <div className="sr-wwd-features">
              {features.map((f) => (
                <div key={f.num} className="sr-wwd-feature sr-stagger-item">
                  <div className="sr-wwd-feature-num" aria-hidden="true">{f.num}</div>
                  <div className="sr-wwd-feature-body">
                    <h3>{f.title}</h3>
                    <p>{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Signature Plates */}
      <section className="sr-plates" aria-labelledby="plates-heading">
        <div className="container">
          <div className="sr-plates-intro">
            <div className="sr-reveal">
              <p className="sr-section-label">Signature Plates</p>
              <h2 className="sr-section-heading" id="plates-heading">
                Three roasts.<br />All of them the main event.
              </h2>
            </div>
            <div className="sr-plates-intro-right sr-reveal">
              <p>
                Every main is served with roast potatoes done in beef dripping, seasonal vegetables, a freshly baked Yorkshire pudding, and a jug of our house gravy. Pick your meat. Everything else is sorted.
              </p>
            </div>
          </div>

          <div className="sr-plates-grid">
            {plates.map((plate) => (
              <article
                key={plate.name}
                className={`sr-plate-card sr-plate-card--${plate.size === "large" ? "large" : "medium"} sr-stagger-item`}
              >
                <div className="sr-plate-img-wrap">
                  <Image
                    src={plate.img}
                    alt={plate.alt}
                    fill
                    sizes={plate.size === "large" ? "(max-width: 900px) 100vw, 55vw" : "(max-width: 900px) 100vw, 25vw"}
                    className="sr-plate-img"
                  />
                </div>
                <div className="sr-plate-overlay" aria-hidden="true" />
                <div className="sr-plate-info">
                  <span className="sr-plate-tag">{plate.tag}</span>
                  <h3 className="sr-plate-name">{plate.name}</h3>
                  <p className="sr-plate-desc">{plate.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="sr-plates-menu-link sr-reveal">
            <Link href="/menu" className="sr-btn-ghost-dark">
              See the Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="sr-testimonials" aria-labelledby="testi-heading">
        <div className="container">
          <div className="sr-reveal">
            <p className="sr-section-label">From the Tables</p>
            <h2 className="sr-section-heading" id="testi-heading">
              What our regulars say.
            </h2>
          </div>

          <div className="sr-testi-grid">
            {testimonials.map((t) => (
              <article key={t.name} className="sr-testi-card sr-stagger-item">
                <div className="sr-testi-quote-mark" aria-hidden="true">&ldquo;</div>
                <p className="sr-testi-text">&ldquo;{t.text}&rdquo;</p>
                <div className="sr-testi-author">
                  <div className="sr-testi-avatar" aria-hidden="true">{t.initial}</div>
                  <div>
                    <p className="sr-testi-name">{t.name}</p>
                    <p className="sr-testi-location">{t.location}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="sr-cta-band" aria-labelledby="cta-heading">
        <div className="container">
          <div className="sr-reveal">
            <h2 className="sr-cta-band-heading" id="cta-heading">
              Come for the roast,<br />stay for the <em>pudding.</em>
            </h2>
            <p className="sr-cta-band-sub">
              Every Sunday from 11:30am at 112 Broadway Avenue. No bookings required, but we always recommend one for groups of four or more.
            </p>
            <div className="sr-cta-band-btns">
              <Link href="/contact" className="sr-btn-primary">
                Book a Table
              </Link>
              <Link href="/menu" className="sr-btn-ghost">
                View the Menu
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
