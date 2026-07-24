"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "#shop", label: "Букеты" },
  { href: "#services", label: "Свадьбы" },
  { href: "#about", label: "О нас" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Subtle border/shadow once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-cream/95 backdrop-blur-sm transition-colors duration-300 ${
        scrolled ? "border-b border-sand" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-4 sm:px-6 md:px-12 md:py-[18px]">
        {/* Left: desktop nav / mobile hamburger */}
        <div className="flex flex-1 items-center">
          <nav
            aria-label="Основная навигация"
            className="hidden items-center gap-7 text-[15px] tracking-[0.04em] md:flex"
          >
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-forest transition-colors hover:text-sage"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="-ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full text-forest transition-colors hover:text-sage md:hidden"
          >
            <span className="sr-only">Меню</span>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Center: logo + wordmark */}
        <Link
          href="#top"
          className="flex shrink-0 items-center gap-3"
          aria-label="Bulvar Flowers — на главную"
        >
          <Image
            src="/images/logo.png"
            alt="Логотип Bulvar Flowers"
            width={52}
            height={52}
            priority
            className="block h-[42px] w-[42px] md:h-[52px] md:w-[52px]"
          />
          <span className="font-heading text-2xl font-medium tracking-[0.03em] md:text-[30px]">
            Bulvar
          </span>
        </Link>

        {/* Right: shop link + cart pill */}
        <div className="flex flex-1 items-center justify-end gap-4 text-[15px] tracking-[0.04em] whitespace-nowrap md:gap-7">
          <Link
            href="#visit"
            className="hidden text-forest transition-colors hover:text-sage sm:inline"
          >
            Наш магазин
          </Link>
          <Link
            href="#shop"
            className="rounded-full border border-forest px-4 py-2 text-forest transition-colors hover:bg-forest hover:text-cream md:px-5"
          >
            Корзина (0)
          </Link>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-sand bg-cream md:hidden"
      >
        <nav aria-label="Мобильная навигация" className="flex flex-col px-5 py-2">
          {[...navLinks, { href: "#visit", label: "Наш магазин" }].map(
            (link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-sand/60 py-3 text-lg text-forest transition-colors last:border-b-0 hover:text-sage"
              >
                {link.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
