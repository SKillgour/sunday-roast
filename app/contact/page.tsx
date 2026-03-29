import type { Metadata } from "next";
import SundayScrollAnimations from "@/components/SundayScrollAnimations";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Book a Table | Sunday Roast Palmerston North",
  description: "Book a table at Sunday Roast, 112 Broadway Avenue, Palmerston North. Open every Sunday from 11:30am to 4:00pm. Call 06-355 1180.",
};

export default function ContactPage() {
  return (
    <>
      <SundayScrollAnimations />

      {/* Page Hero */}
      <section className="sr-contact-hero" aria-labelledby="contact-heading">
        <div className="container">
          <p className="sr-section-label">Get in Touch</p>
          <h1 className="sr-contact-hero-heading" id="contact-heading">
            Find us on<br />Broadway Avenue.
          </h1>
          <p className="sr-contact-hero-sub">
            We are open every Sunday from 11:30am. Walk-ins welcome, but a booking makes life easier for everyone.
          </p>
        </div>
      </section>

      {/* Contact Body */}
      <section className="sr-contact-body" aria-label="Contact details and booking form">
        <div className="container">
          <div className="sr-contact-grid">

            {/* Info Column */}
            <div>
              <div className="sr-contact-info-block sr-reveal">
                <p className="sr-contact-info-label">Address</p>
                <p className="sr-contact-info-value">
                  112 Broadway Avenue<br />
                  Palmerston North
                </p>
                <p className="sr-contact-info-sub">Central city, easy street parking on Sundays.</p>
              </div>

              <div className="sr-contact-info-block sr-reveal">
                <p className="sr-contact-info-label">Opening Hours</p>
                <p className="sr-contact-info-value">Sunday: 11:30am to 4:00pm</p>
                <p className="sr-contact-info-sub">
                  Closed Monday to Saturday. Sunday only. That is the whole point.
                </p>
              </div>

              <div className="sr-contact-info-block sr-reveal">
                <p className="sr-contact-info-label">Phone</p>
                <p className="sr-contact-info-value">
                  <a href="tel:0635511180" className="sr-contact-phone-link">06-355 1180</a>
                </p>
                <p className="sr-contact-info-sub">
                  Best reached Sunday mornings from 10:00am.
                </p>
              </div>

              <div className="sr-contact-info-block sr-reveal">
                <p className="sr-contact-info-label">Facebook</p>
                <p className="sr-contact-info-value">
                  <a
                    href="https://www.facebook.com/pages/Sunday-Roast/149184978471583"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sr-contact-phone-link"
                  >
                    Sunday Roast on Facebook
                  </a>
                </p>
                <p className="sr-contact-info-sub">Follow us for weekly specials and updates.</p>
              </div>

              {/* Map placeholder */}
              <div
                className="sr-map-placeholder sr-reveal"
                role="img"
                aria-label="Map showing Sunday Roast location on Broadway Avenue, Palmerston North"
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="sr-map-icon">
                  <path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/>
                  <circle cx="12" cy="10" r="3"/>
                </svg>
                <p>Find us on Broadway Avenue</p>
                <span>112 Broadway Avenue, Palmerston North</span>
              </div>
            </div>

            {/* Form Column */}
            <div className="sr-reveal">
              <ContactForm />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
