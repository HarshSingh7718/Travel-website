"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
        .fromTo(
          logoRef.current,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          linksRef.current?.querySelectorAll("li") ?? [],
          { y: -20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.07,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .fromTo(
          actionsRef.current?.children ?? [],
          { x: 30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        );
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 sm:px-6 lg:px-10 h-[60px]"
        style={{ backgroundColor: "#001f4c" }}
      >
        {/* Brand Logo & Name */}
        <div ref={logoRef} className="flex items-center flex-shrink-0">
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-sm">
              <Image
                src="/images/nav-logo.png"
                alt="AB's Abode Logo"
                fill
                priority
                className="object-contain"
                sizes="40px"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span
                className="text-white font-serif font-medium text-base sm:text-lg tracking-wide group-hover:text-[#c9a84c] transition-colors"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                AB&apos;s Abode
              </span>
              <span
                className="text-[#c9a84c] text-[8.5px] sm:text-[9px] font-semibold tracking-[0.18em] uppercase mt-0.5"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                A Boutique Hotel
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <ul
          ref={linksRef}
          className="hidden md:flex items-center gap-6 lg:gap-8 list-none m-0 p-0"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className={`text-white text-sm font-medium tracking-wide transition-all hover:opacity-100 ${
                  link.label === "Home"
                    ? "opacity-100 border-b-2 border-[#c9a84c] pb-0.5"
                    : "opacity-70 hover:text-[#c9a84c]"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions & Mobile Menu Toggle */}
        <div ref={actionsRef} className="flex items-center gap-3 sm:gap-4">
          <Link
            href="/login"
            className="text-white text-sm font-medium opacity-80 hover:opacity-100 transition-opacity hidden sm:block"
          >
            Log in
          </Link>
          <Link
            href="/book"
            className="inline-flex items-center justify-center px-3.5 sm:px-4 h-8 text-[11px] sm:text-xs font-semibold tracking-wide rounded-sm border transition-colors whitespace-nowrap"
            style={{ color: "#c9a84c", borderColor: "#c9a84c" }}
          >
            Book a Stay
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm text-white hover:text-[#c9a84c] transition-colors cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-side-menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Side Menu Backdrop & Slide-Over Drawer */}
      <div
        className={`md:hidden fixed inset-0 z-[60] transition-opacity duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/60 backdrop-blur-[2px]"
          onClick={() => setIsMobileMenuOpen(false)}
          aria-hidden="true"
        />

        {/* Slide-Over Side Panel */}
        <aside
          id="mobile-side-menu"
          aria-label="Mobile navigation"
          className={`absolute top-0 right-0 bottom-0 w-[290px] max-w-[82vw] flex flex-col justify-between shadow-2xl border-l border-[#c9a84c]/25 transition-transform duration-300 ease-out ${
            isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
          style={{ backgroundColor: "#001f4c" }}
        >
          {/* Drawer Header */}
          <div>
            <div className="flex items-center justify-between px-5 h-[64px] border-b border-white/10">
              <Link
                href="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-2.5"
              >
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src="/images/nav-logo.png"
                    alt="AB's Abode Logo"
                    fill
                    className="object-contain"
                    sizes="32px"
                  />
                </div>
                <div className="flex flex-col leading-none">
                  <span
                    className="text-white font-serif font-medium text-base tracking-wide"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    AB&apos;s Abode
                  </span>
                  <span
                    className="text-[#c9a84c] text-[8px] font-semibold tracking-[0.18em] uppercase mt-0.5"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    A Boutique Hotel
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-8 h-8 rounded-sm flex items-center justify-center text-white/80 hover:text-[#c9a84c] transition-colors cursor-pointer"
                aria-label="Close navigation menu"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="px-5 py-6">
              <ul className="flex flex-col gap-1 list-none m-0 p-0">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`flex items-center justify-between py-3 px-3 rounded-sm text-sm font-medium tracking-wide transition-colors ${
                        link.label === "Home"
                          ? "text-[#c9a84c] bg-white/5 border-l-2 border-[#c9a84c]"
                          : "text-white/85 hover:text-[#c9a84c] hover:bg-white/5"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs opacity-60">&rsaquo;</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Drawer Footer Actions */}
          <div className="px-5 py-6 border-t border-white/10 flex flex-col gap-3">
            <div className="text-[11px] text-[#c8d3e3]/80 leading-relaxed mb-1">
              <p className="font-medium text-white/90">Mussoorie Concierge</p>
              <a
                href="tel:+919837010504"
                className="hover:text-[#c9a84c] transition-colors"
              >
                +91 9837010504
              </a>
            </div>

            <Link
              href="/book"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center h-10 text-xs font-semibold tracking-widest uppercase rounded-sm transition-opacity hover:opacity-90"
              style={{ backgroundColor: "#c9a84c", color: "#1a1408" }}
            >
              Book a Stay
            </Link>

            <Link
              href="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center h-9 text-xs font-medium tracking-wide text-white/85 hover:text-white border border-white/20 rounded-sm transition-colors"
            >
              Log in
            </Link>
          </div>
        </aside>
      </div>
    </>
  );
}
