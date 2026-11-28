"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#sobre", label: "01 Sobre" },
  { href: "#skills", label: "02 Stack" },
  { href: "#experiencia", label: "03 Trajetória" },
  { href: "#projetos", label: "04 Entregas" },
  { href: "#contato", label: "05 Contato" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-[var(--rule)] bg-[color-mix(in_srgb,var(--bg)_92%,white)]" : ""
      }`}
    >
      <div className="shell flex h-14 items-center justify-between md:h-16">
        <a href="#topo" className="font-mono-label text-xs uppercase tracking-[0.18em]">
          <span className="text-[var(--stamp)]">WM</span>
          <span className="mx-2 text-[var(--rule-strong)]">/</span>
          <span>REGISTRO TÉCNICO</span>
        </a>

        <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)] transition-colors hover:text-[var(--stamp)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="font-mono-label text-[11px] uppercase tracking-[0.16em] lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fechar" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="menu-mobile"
          className="border-b border-[var(--rule)] bg-[var(--bg)] px-4 py-4 lg:hidden"
        >
          <ul className="space-y-3">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-mono-label text-sm uppercase tracking-[0.14em]"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
