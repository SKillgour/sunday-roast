import type { Metadata } from "next";
import Link from "next/link";
import SundayScrollAnimations from "@/components/SundayScrollAnimations";

export const metadata: Metadata = {
  title: "Menu | Sunday Roast Palmerston North",
  description: "Full Sunday roast menu. Starters, slow-roasted mains, sides and desserts. Served every Sunday from 11:30am at 112 Broadway Avenue.",
};

const starters = [
  {
    name: "Soup of the Day",
    desc: "Made fresh each Sunday. Ask your server for today's selection. Served with a warm dinner roll.",
    price: "$12",
  },
  {
    name: "Prawn Cocktail",
    desc: "Chilled New Zealand prawns, classic Marie Rose, shredded iceberg, brown bread.",
    price: "$16",
  },
  {
    name: "Garlic Mushrooms on Toast",
    desc: "Field mushrooms in a garlic, thyme and cream sauce, served on thick sourdough toast.",
    price: "$14",
  },
  {
    name: "Bread and Butter",
    desc: "A basket of warm white and granary rolls with proper salted butter. Simple, honest.",
    price: "$7",
  },
];

const mains = [
  {
    tag: "House Favourite",
    name: "Slow-Roasted Rib-Eye Beef",
    desc: "Dry-aged rib-eye, roasted low and slow overnight. Served medium-rare unless requested otherwise, with a red wine and bone marrow jus poured tableside. The one that sells out first, every week.",
    price: "$38",
    featured: true,
  },
  {
    tag: "New Zealand Lamb",
    name: "Herb-Crusted Leg of Lamb",
    desc: "Whole leg rubbed with rosemary, garlic and Dijon mustard. Roasted until the crust is deep amber and the meat pulls in long, tender shreds.",
    price: "$36",
    featured: false,
  },
  {
    tag: "Free-Range Poultry",
    name: "Free-Range Roast Chicken (Half)",
    desc: "Half a free-range bird from a local supplier, butter-basted under the skin with fresh thyme and lemon zest. Crisp skin, juicy right through to the bone.",
    price: "$28",
    featured: false,
  },
  {
    tag: "The Other White Meat",
    name: "Roast Belly of Pork with Crackle",
    desc: "Slow-roasted pork belly with a thick layer of proper crackling. Served with house-made apple sauce and sage stuffing on the side.",
    price: "$34",
    featured: false,
  },
  {
    tag: "Vegetarian",
    name: "Mushroom and Chestnut Wellington",
    desc: "Portobello mushrooms, roasted chestnuts, caramelised onions and spinach wrapped in buttery puff pastry. Served with a rich mushroom gravy. Not an afterthought.",
    price: "$30",
    featured: false,
  },
];

const sides = [
  {
    name: "Extra Yorkshire Pudding",
    desc: "One more, freshly baked. You know you want it.",
    price: "$5",
  },
  {
    name: "Roast Potatoes (extra)",
    desc: "Done in beef dripping until properly golden and crunchy. Served in a small bowl.",
    price: "$7",
  },
  {
    name: "Cauliflower Cheese",
    desc: "Whole roasted cauliflower florets in a sharp cheddar sauce, bubbled under the grill.",
    price: "$9",
  },
  {
    name: "Honey-Glazed Carrots",
    desc: "Chantenay carrots slow-roasted with butter, honey and a pinch of thyme.",
    price: "$7",
  },
  {
    name: "Sage and Onion Stuffing",
    desc: "Classic British stuffing, baked in the tin alongside the pork. Crisp on the outside, soft within.",
    price: "$6",
  },
];

const desserts = [
  {
    name: "Sticky Toffee Pudding with Custard",
    desc: "The real thing. Warm date sponge, house-made toffee sauce, proper poured custard. A non-negotiable for first-timers.",
    price: "$14",
  },
  {
    name: "Apple and Blackberry Crumble",
    desc: "Bramley apples and fresh blackberries under a thick oat and brown sugar crumble. Served with vanilla ice cream or cream.",
    price: "$13",
  },
  {
    name: "Pavlova with Cream and Berries",
    desc: "Crisp meringue shell, whipped cream, seasonal fresh berries and a dusting of icing sugar. Light enough after a roast.",
    price: "$12",
  },
  {
    name: "Cheese Board with Crackers",
    desc: "A selection of three cheeses, water crackers, quince paste and a handful of walnuts. Ask your server for today's cheeses.",
    price: "$16",
  },
];

export default function MenuPage() {
  return (
    <>
      <SundayScrollAnimations />

      {/* Page Hero */}
      <section className="sr-menu-hero" aria-labelledby="menu-heading">
        <div className="container sr-menu-hero-inner">
          <p className="sr-section-label">The Full Menu</p>
          <h1 className="sr-menu-hero-heading" id="menu-heading">
            Everything on<br />the Sunday table.
          </h1>
          <p className="sr-menu-hero-sub">
            Every main comes with roast potatoes, seasonal vegetables, a freshly baked Yorkshire pudding and a jug of our house gravy. No exceptions. No substitutions needed.
          </p>
        </div>
      </section>

      {/* Menu Body */}
      <div className="sr-menu-body">
        <div className="container">

          <div className="sr-menu-note sr-reveal">
            <p>
              <strong>Served every Sunday from 11:30am until 4:00pm.</strong> All mains include roast potatoes cooked in beef dripping, seasonal vegetables, one Yorkshire pudding and unlimited house gravy. Bookings recommended for groups of four or more. Phone us on 06-355 1180.
            </p>
          </div>

          {/* Starters */}
          <section className="sr-menu-section sr-reveal" aria-labelledby="starters-heading">
            <div className="sr-menu-section-header">
              <h2 className="sr-menu-section-title" id="starters-heading">Starters</h2>
              <div className="sr-menu-section-line" aria-hidden="true" />
            </div>
            <div className="sr-menu-list">
              {starters.map((item) => (
                <div key={item.name} className="sr-menu-item sr-stagger-item">
                  <div className="sr-menu-item-left">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="sr-menu-item-price">{item.price}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Mains */}
          <section className="sr-menu-section" aria-labelledby="mains-heading">
            <div className="sr-menu-section-header sr-reveal">
              <h2 className="sr-menu-section-title" id="mains-heading">The Roasts</h2>
              <div className="sr-menu-section-line" aria-hidden="true" />
              <span className="sr-menu-section-sub">All mains served with the full trimmings</span>
            </div>
            <div className="sr-mains-grid">
              {mains.map((item) => (
                <article
                  key={item.name}
                  className={`sr-main-card sr-stagger-item${item.featured ? " sr-main-card--featured" : ""}`}
                >
                  <p className="sr-main-card-tag">{item.tag}</p>
                  <h3 className="sr-main-card-name">{item.name}</h3>
                  <p className="sr-main-card-desc">{item.desc}</p>
                  <p className="sr-main-card-includes">
                    Includes: roast potatoes, seasonal veg, Yorkshire pudding, homemade gravy
                  </p>
                  <p className="sr-main-card-price">{item.price}</p>
                </article>
              ))}
            </div>
          </section>

          {/* Sides */}
          <section className="sr-menu-section sr-reveal" aria-labelledby="sides-heading">
            <div className="sr-menu-section-header">
              <h2 className="sr-menu-section-title" id="sides-heading">Sides (Extra)</h2>
              <div className="sr-menu-section-line" aria-hidden="true" />
            </div>
            <div className="sr-menu-list">
              {sides.map((item) => (
                <div key={item.name} className="sr-menu-item sr-stagger-item">
                  <div className="sr-menu-item-left">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="sr-menu-item-price">{item.price}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Desserts */}
          <section className="sr-menu-section sr-reveal" aria-labelledby="desserts-heading">
            <div className="sr-menu-section-header">
              <h2 className="sr-menu-section-title" id="desserts-heading">Desserts</h2>
              <div className="sr-menu-section-line" aria-hidden="true" />
            </div>
            <div className="sr-menu-list">
              {desserts.map((item) => (
                <div key={item.name} className="sr-menu-item sr-stagger-item">
                  <div className="sr-menu-item-left">
                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                  </div>
                  <span className="sr-menu-item-price">{item.price}</span>
                </div>
              ))}
            </div>
          </section>

          {/* CTA */}
          <div className="sr-menu-cta sr-reveal">
            <p className="sr-menu-cta-text">
              Ready to book your table?
            </p>
            <div className="sr-menu-cta-btns">
              <Link href="/contact" className="sr-btn-primary">
                Make a Booking
              </Link>
              <a href="tel:0635511180" className="sr-btn-ghost-dark">
                Call 06-355 1180
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
