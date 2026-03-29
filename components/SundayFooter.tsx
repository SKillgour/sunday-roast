import Link from "next/link";

export default function SundayFooter() {
  return (
    <footer className="sr-footer" aria-label="Site footer">
      <div className="container">
        <div className="sr-footer-grid">
          <div>
            <div className="sr-footer-logo">
              Sunday <span>Roast</span>
            </div>
            <p className="sr-footer-tagline">
              Proper British roast served fresh every Sunday in the heart of Palmerston North. Come hungry, leave happy.
            </p>
          </div>

          <div>
            <p className="sr-footer-col-heading">Visit Us</p>
            <ul className="sr-footer-list">
              <li>112 Broadway Avenue</li>
              <li>Palmerston North, NZ</li>
              <li>
                <a href="tel:0635511180">06-355 1180</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="sr-footer-col-heading">Hours</p>
            <ul className="sr-footer-list">
              <li>Sunday: 11:30am to 4:00pm</li>
              <li className="sr-footer-closed">Monday to Saturday: Closed</li>
            </ul>

            <p className="sr-footer-col-heading sr-footer-col-heading--spaced">Quick Links</p>
            <ul className="sr-footer-list">
              <li><Link href="/menu">View Menu</Link></li>
              <li><Link href="/contact">Book a Table</Link></li>
            </ul>
          </div>
        </div>

        <hr className="sr-footer-divider" />

        <div className="sr-footer-bottom">
          <p className="sr-footer-copy">
            &copy; {new Date().getFullYear()} Sunday Roast, Palmerston North. All rights reserved.
          </p>
          <a
            href="https://www.facebook.com/pages/Sunday-Roast/149184978471583"
            target="_blank"
            rel="noopener noreferrer"
            className="sr-footer-fb"
            aria-label="Sunday Roast on Facebook"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
            Facebook
          </a>
        </div>
      </div>
      <style>{`.footer-credit { text-align: center; font-size: 0.68rem; opacity: 0.35; margin-top: 1.5rem; padding-bottom: 0.75rem; letter-spacing: 0.02em; } .footer-credit a { color: inherit; text-decoration: none; } .footer-credit a:hover { opacity: 0.7; }`}</style>
      <p className="footer-credit">Website by <a href="https://insightly.nz" target="_blank" rel="noopener noreferrer">Insightly</a></p>
    </footer>
  );
}
