"use client";

import Link from "next/link";
import { useState } from "react";

const searchIndex = [
  { label: "Home", href: "/", tag: "Page" },
  { label: "Products — Davora", href: "/#products", tag: "Section" },
  { label: "Pricing", href: "/#pricing", tag: "Section" },
  { label: "Connectors (Coming Soon)", href: "/#connectors", tag: "Section" },
  { label: "Company / About", href: "/#about", tag: "Section" },
  { label: "Vision", href: "/#vision", tag: "Section" },
  { label: "Blog", href: "/blog", tag: "Page" },
  { label: "Careers", href: "/careers", tag: "Page" },
  { label: "Contact", href: "/#contact", tag: "Section" },
  { label: "Launch Davora app", href: "https://davora.xyz", tag: "External" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const closeMenu = () => {
    setMenuOpen(false);
    setExpanded(null);
  };

  const results = query.trim()
    ? searchIndex.filter((s) =>
        s.label.toLowerCase().includes(query.trim().toLowerCase())
      )
    : searchIndex;

  return (
    <>
      <header className="header">
        <div className="header-container">
          <Link href="/" className="brand-logo" aria-label="NOZIBI Home">
            <img
              src="/nozibi-mark.png"
              alt="Nozibi"
              className="brand-logo-img"
            />
          </Link>

          <nav className="header-nav" aria-label="Primary">
            <a href="/#products">Products</a>
            <a href="/#about">Company</a>

            <div className="nav-item-dropdown">
              <button className="nav-dropdown-trigger" type="button">
                Resources <span className="nav-caret">▾</span>
              </button>
              <div className="nav-dropdown-panel">
                <Link href="/blog">
                  Blog
                  <span className="nav-dropdown-sub">
                    Notes on AI &amp; product
                  </span>
                </Link>
                <a href="/#vision">
                  Our Approach
                  <span className="nav-dropdown-sub">Vision &amp; values</span>
                </a>
                <a href="/#pricing">
                  Pricing
                  <span className="nav-dropdown-sub">Davora plans</span>
                </a>
              </div>
            </div>

            <Link href="/careers">Careers</Link>
            <a href="/#contact">Contact</a>
          </nav>

          <div className="header-actions">
            <button
              className="icon-btn"
              aria-label="Search"
              onClick={() => {
                setSearchOpen((v) => !v);
                setQuery("");
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.5" y2="16.5" />
              </svg>
            </button>
            <button
              className="hamburger"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="search-panel">
            <div className="search-row">
              <input
                className="search-input"
                type="text"
                placeholder="Search Nozibi…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                aria-label="Search"
              />
              <button
                className="search-cancel"
                onClick={() => setSearchOpen(false)}
              >
                Cancel
              </button>
            </div>
            <ul className="search-results">
              {results.length === 0 && (
                <li
                  style={{
                    padding: "10px 8px",
                    color: "rgba(10,10,10,0.4)",
                    fontSize: "0.9rem",
                  }}
                >
                  No results.
                </li>
              )}
              {results.map((r) => (
                <li key={r.label}>
                  <a
                    href={r.href}
                    target={r.tag === "External" ? "_blank" : undefined}
                    rel={
                      r.tag === "External" ? "noopener noreferrer" : undefined
                    }
                    onClick={() => setSearchOpen(false)}
                  >
                    {r.label}
                    <span className="search-tag">{r.tag}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>

      {menuOpen && (
        <div className="mobile-overlay" role="dialog" aria-modal="true">
          <div className="mobile-overlay-top">
            <Link
              href="/"
              className="brand-logo"
              aria-label="NOZIBI Home"
              onClick={closeMenu}
            >
              <img
                src="/nozibi-mark.png"
                alt="Nozibi"
                className="brand-logo-img"
              />
            </Link>
            <button
              className="close-btn"
              aria-label="Close menu"
              onClick={closeMenu}
            >
              ×
            </button>
          </div>

          <nav className="mobile-overlay-nav" aria-label="Mobile">
            <Link href="/" className="mobile-link" onClick={closeMenu}>
              Home
            </Link>
            <a href="/#products" className="mobile-link" onClick={closeMenu}>
              Products
            </a>

            <button
              className="mobile-link mobile-link-expand"
              onClick={() =>
                setExpanded(expanded === "company" ? null : "company")
              }
              aria-expanded={expanded === "company"}
            >
              Company
              <span className="chevron">
                {expanded === "company" ? "˄" : "˅"}
              </span>
            </button>
            {expanded === "company" && (
              <div className="mobile-sub">
                <a href="/#about" onClick={closeMenu}>
                  About us
                </a>
                <a href="/#about" onClick={closeMenu}>
                  Leadership
                </a>
                <a href="/#vision" onClick={closeMenu}>
                  Vision
                </a>
                <a href="/careers" onClick={closeMenu}>
                  Careers
                </a>
              </div>
            )}

            <button
              className="mobile-link mobile-link-expand"
              onClick={() =>
                setExpanded(expanded === "resources" ? null : "resources")
              }
              aria-expanded={expanded === "resources"}
            >
              Resources
              <span className="chevron">
                {expanded === "resources" ? "˄" : "˅"}
              </span>
            </button>
            {expanded === "resources" && (
              <div className="mobile-sub">
                <Link href="/blog" onClick={closeMenu}>
                  Blog
                </Link>
                <a href="/#pricing" onClick={closeMenu}>
                  Pricing
                </a>
                <a href="/#connectors" onClick={closeMenu}>
                  Connectors
                </a>
              </div>
            )}

            <a
              href="mailto:nozibiofficial@gmail.com"
              className="mobile-link"
              onClick={closeMenu}
            >
              Contact
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
