"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Over mij", href: "/over-mij/" },
  { label: "Kraamzorg", href: "/kraamzorg/" },
  { label: "Reviews", href: "/reviews/" },
  { label: "Werkgebied", href: "/werkgebied/" },
  { label: "Contact", href: "/contact/" },
];

const aanmeldenUrl =
  "https://marleyskraamzorg.mijngeboortezorg.nl/Aanvragen/kraamzorg?mode=frame";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState("");

  const pathname = usePathname();

  const isMobileMenuOpen =
    mobileOpen && menuPathname === pathname;

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const openMobileMenu = () => {
    setMenuPathname(pathname);
    setMobileOpen(true);
  };

  const closeMobileMenu = () => {
    setMobileOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <nav className="fixed left-0 right-0 top-0 z-[900] border-b border-berry-dark/[0.08] bg-white">
        <div className="mx-auto flex h-[76px] max-w-[1480px] items-center justify-between px-5 sm:px-8 lg:h-[84px] lg:px-12">
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="relative z-10 h-12 w-[145px] flex-shrink-0 sm:h-14 sm:w-[165px]"
            aria-label="Marley's Kraamzorg - home"
          >
            <Image
              src="/images/logo.webp"
              alt="Marley's Kraamzorg"
              fill
              priority
              className="object-contain object-left"
              sizes="165px"
            />
          </Link>

          <div className="hidden items-center gap-6 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`relative py-2 font-cinzel text-[12px] uppercase tracking-[0.055em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-primary after:transition-all after:duration-300 ${
                  isActive(link.href)
                    ? "text-primary after:w-full"
                    : "text-berry-dark after:w-0 hover:text-primary hover:after:w-full"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <a
            href={aanmeldenUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[46px] items-center justify-center bg-primary px-7 font-cinzel text-[10px] uppercase tracking-[0.13em] text-white transition-colors duration-300 hover:bg-primary-hover lg:inline-flex"
          >
            Meld je aan
          </a>

          <button
            type="button"
            onClick={
              isMobileMenuOpen ? closeMobileMenu : openMobileMenu
            }
            className="relative z-[920] flex h-12 w-12 items-center justify-center text-berry-dark transition-colors hover:text-primary lg:hidden"
            aria-label={isMobileMenuOpen ? "Sluit menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="relative block h-[22px] w-[27px]">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 h-[2px] bg-current transition-all duration-300 ${
                  isMobileMenuOpen
                    ? "top-[10px] w-[27px] rotate-45"
                    : "w-[27px]"
                }`}
              />

              <span
                aria-hidden="true"
                className={`absolute left-0 top-[10px] h-[2px] w-[19px] bg-current transition-all duration-300 ${
                  isMobileMenuOpen
                    ? "translate-x-2 opacity-0"
                    : "opacity-100"
                }`}
              />

              <span
                aria-hidden="true"
                className={`absolute bottom-0 right-0 h-[2px] bg-current transition-all duration-300 ${
                  isMobileMenuOpen
                    ? "bottom-[10px] w-[27px] -rotate-45"
                    : "w-[23px]"
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      <div
        id="mobile-navigation"
        aria-hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen}
        className={`fixed inset-0 z-[910] bg-white transition-all duration-300 lg:hidden ${
          isMobileMenuOpen
            ? "visible translate-x-0 opacity-100"
            : "invisible translate-x-4 opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-8 pb-10 pt-28 sm:px-12">
          <div className="mb-9 border-b border-berry-dark/15 pb-5">
            <p className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-primary">
              Marley&apos;s Kraamzorg
            </p>
          </div>

          <nav
            aria-label="Mobiele navigatie"
            className="flex flex-col"
          >
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                aria-current={isActive(link.href) ? "page" : undefined}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                className={`flex items-center justify-between border-b border-berry-dark/10 py-5 font-cinzel text-xl uppercase tracking-[0.045em] transition-colors duration-200 sm:text-2xl ${
                  isActive(link.href)
                    ? "text-primary"
                    : "text-berry-dark hover:text-primary"
                }`}
              >
                <span>{link.label}</span>
                <span className="font-cinzel text-sm text-primary/60">
                  0{index + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="mt-auto">
            <a
              href={aanmeldenUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isMobileMenuOpen ? 0 : -1}
              className="flex min-h-[54px] w-full items-center justify-center bg-primary px-7 font-cinzel text-[11px] uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-primary-hover"
            >
              Meld je aan
            </a>

            <p className="mt-5 text-center font-cinzel text-[9px] uppercase tracking-[0.16em] text-berry-dark/50">
              Persoonlijke kraamzorg in Rotterdam
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
