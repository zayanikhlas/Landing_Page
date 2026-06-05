"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  {
    label: "Neighbourhoods",
    children: ["Serra", "Cilia", "Capria", "Lacina", "Distrikt"],
  },
  { label: "Contact Us", href: "#contact" },
  { label: "Download a brochure", href: "#brochure" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="fixed left-0 right-0 top-0 z-50">
      <div className="mx-auto flex max-w-site items-center justify-between px-5 py-6 sm:px-[50px]">
        <Link href="/" className="relative z-10">
          <span className="font-display text-2xl tracking-wide text-white sm:text-3xl">
            Ghaf Woods
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => setDropdownOpen(true)}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <button className="text-sm uppercase tracking-[1px] text-white transition-opacity hover:opacity-70">
                  {link.label}
                </button>
                {dropdownOpen && (
                  <div className="absolute left-0 top-full mt-2 min-w-[180px] bg-white py-3 shadow-lg">
                    {link.children.map((child) => (
                      <Link
                        key={child}
                        href={`#${child.toLowerCase()}`}
                        className="block px-5 py-2 text-sm text-forest transition-colors hover:bg-forest/5"
                      >
                        {child}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.label}
                href={link.href || "#"}
                className="text-sm uppercase tracking-[1px] text-white transition-opacity hover:opacity-70"
              >
                {link.label}
              </Link>
            )
          )}

          <div className="flex items-center gap-3 border-l border-white/30 pl-6">
            {["EN", "AR", "ZH"].map((lang, i) => (
              <button
                key={lang}
                className={`text-xs uppercase tracking-wider ${
                  i === 0 ? "text-white" : "text-white/50 hover:text-white"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        </nav>

        <button
          className="relative z-10 flex flex-col gap-1.5 lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 bg-forest-dark/95 pt-24 lg:hidden">
          <nav className="flex flex-col gap-6 px-8">
            {navLinks.map((link) => (
              <div key={link.label}>
                <span className="text-lg uppercase tracking-[1px] text-white">
                  {link.label}
                </span>
                {link.children && (
                  <div className="mt-2 flex flex-col gap-2 pl-4">
                    {link.children.map((child) => (
                      <Link
                        key={child}
                        href={`#${child.toLowerCase()}`}
                        className="text-sm text-white/70"
                        onClick={() => setMenuOpen(false)}
                      >
                        {child}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
