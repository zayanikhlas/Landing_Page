"use client";

import Link from "next/link";

const footerLinks = {
  neighbourhoods: ["Serra", "Cilia", "Capria", "Lacina", "Distrikt"],
  discover: ["Download Brochure", "Register Interest"],
  communities: [
    "Tilal Al Ghaf",
    "Al Zahia",
    "Al Mouj",
    "Waterfront City",
  ],
};

export default function Footer() {
  return (
    <footer id="contact" className="bg-forest-dark py-20 text-white">
      <div className="mx-auto max-w-site px-5 sm:px-[50px]">
        <div className="mb-16">
          <span className="font-display text-3xl tracking-wide">Ghaf Woods</span>
          <p className="mt-4 text-lg text-white/70">Stay in touch with us</p>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[3px] text-forest-sage">
              Neighbourhoods
            </h4>
            <ul className="space-y-2">
              {footerLinks.neighbourhoods.map((item) => (
                <li key={item}>
                  <Link
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[3px] text-forest-sage">
              Discover Ghaf Woods
            </h4>
            <ul className="space-y-2">
              {footerLinks.discover.map((item) => (
                <li key={item}>
                  <Link
                    href={item === "Download Brochure" ? "#brochure" : "#register"}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-[3px] text-forest-sage">
              Majid Al-Futtaim Communities
            </h4>
            <ul className="space-y-2">
              {footerLinks.communities.map((item) => (
                <li key={item}>
                  <span className="text-sm text-white/70">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div id="register">
            <h4 className="mb-4 text-xs uppercase tracking-[3px] text-forest-sage">
              Register Interest
            </h4>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                className="w-full border border-white/20 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-forest-sage focus:outline-none"
              />
              <button type="submit" className="btn-pill-filled w-full border-0 text-center">
                Submit
              </button>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4 text-xs text-white/50">
            {[
              "Privacy Center",
              "Anti-Fraud",
              "Responsible Disclosure",
              "Terms",
              "Cookies Settings",
            ].map((link) => (
              <span key={link} className="cursor-pointer hover:text-white/70">
                {link}
              </span>
            ))}
          </div>
          <p className="text-xs text-white/50">
            &copy; 2024 Ghaf Woods. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
