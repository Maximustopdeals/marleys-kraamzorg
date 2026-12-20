"use client";

import Link from "next/link";
import Image from "next/image";

const sitemapLinks = [
  { label: "Home", href: "/" },
  { label: "Over mij", href: "/over-mij/" },
  { label: "Kraamzorg", href: "/kraamzorg/" },
  { label: "Reviews", href: "/reviews/" },
  { label: "Werkgebied", href: "/werkgebied/" },
  { label: "Contact", href: "/contact/" },
];

const samenwerkingen = [
  {
    label: "Verloskundigen Zuidplas",
    href: "https://verloskundigenpraktijkzuidplas.nl/",
  },
  {
    label: "IVE Verloskundigen",
    href: "https://www.ive-verloskundigen.nl/",
  },
  {
    label: "VIVE Verloskundigen",
    href: "https://www.viveverloskundigen.nl/",
  },
  {
    label: "Cindy's Kraamzorg",
    href: "https://cindyskraamzorg.nl/",
  },
  {
    label: "Nathalie · Lactatiekundige",
    href: "https://nathalielactatiekundigebegeleiding.nl/",
  },
];

const organisaties = [
  {
    label: "KCKZ",
    href: "https://www.kckz.nl/",
    sub: "Kraamzorg Certificatie",
  },
  {
    label: "Kraammarkt",
    href: "https://kraammarkt.nl/",
    sub: "Dienstverlening",
  },
  {
    label: "Kiwa",
    href: "https://www.kiwa.com/nl/nl/",
    sub: "Gecertificeerd",
  },
];

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const headingClass =
    "mb-5 font-cinzel text-sm uppercase tracking-[0.08em] text-cream";

  const linkClass =
    "font-sans text-sm leading-relaxed text-cream/70 transition-colors duration-200 hover:text-blush";

  return (
    <footer className="relative overflow-hidden bg-berry-dark text-cream">
      {/* Subtiele achtergrond */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(154,30,97,0.12),transparent_60%)]"
      />

      <div className="relative z-10">
        {/* Hoofdfooter */}
        <div className="container-main pb-14 pt-16 md:pb-16 md:pt-20">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.8fr_1.15fr_1fr] lg:gap-10">

            {/* Logo en bedrijfsgegevens */}
            <div className="max-w-sm">
              <Link
                href="/"
                aria-label="Marley's Kraamzorg - Home"
                className="mb-7 inline-flex"
              >
                <Image
                  src="/images/logo-new.webp"
                  alt="Marley's Kraamzorg"
                  width={240}
                  height={96}
                  className="h-20 w-auto object-contain object-left"
                  sizes="240px"
                />
              </Link>

              <p className="mb-6 max-w-xs font-sans text-sm leading-7 text-cream/75">
                Persoonlijke kraamzorg in Rotterdam met één vast gezicht.
              </p>

              <div className="space-y-2 font-sans text-xs leading-relaxed text-cream/55">
                <p>KvK: 92463398</p>
                <p>KCKZ: 218156</p>
              </div>
            </div>

            {/* Sitemap */}
            <div>
              <h2 className={headingClass}>Sitemap</h2>

              <div className="mb-6 h-px w-9 bg-blush/50" />

              <ul className="space-y-3">
                {sitemapLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Samenwerkingen */}
            <div>
              <h2 className={headingClass}>Samenwerkingen</h2>

              <div className="mb-6 h-px w-9 bg-blush/50" />

              <ul className="space-y-3">
                {samenwerkingen.map((item) => (
                  <li key={item.href}>
                    <ExternalLink
                      href={item.href}
                      className={`${linkClass} inline-flex items-start gap-2`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 text-[10px] text-blush/70"
                      >
                        ✦
                      </span>
                      <span>{item.label}</span>
                    </ExternalLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h2 className={headingClass}>Contact</h2>

              <div className="mb-6 h-px w-9 bg-blush/50" />

              <div className="space-y-5 font-sans text-sm leading-relaxed text-cream/75">
                <p className="flex items-start gap-3">
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 flex-shrink-0 text-blush"
                    aria-hidden="true"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Dr. J.J.P. Oudsingel 62, Rotterdam</span>
                </p>

                <a
                  href="tel:+31645041484"
                  className="flex items-center gap-3 transition-colors duration-200 hover:text-blush"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="flex-shrink-0 text-blush"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.86 19.86 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.86 19.86 0 012.11 4.1 2 2 0 014.11 2h3a2 2 0 012 1.72 12.13 12.13 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.13 12.13 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span>06 - 450 414 84</span>
                </a>

                <a
                  href="mailto:info@marleyskraamzorg.nl"
                  className="flex items-center gap-3 transition-colors duration-200 hover:text-blush"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="flex-shrink-0 text-blush"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  <span className="break-all">
                    info@marleyskraamzorg.nl
                  </span>
                </a>

                <div className="border-t border-cream/[0.10] pt-4 text-xs leading-6 text-cream/55">
                  <p>Kantoor: 08:00 - 22:00</p>
                  <p>Spoed/actief: 24/7 bereikbaar</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Onderste footerbalk */}
        <div className="border-t border-cream/[0.10] bg-black/15">
          <div className="container-main py-7">
            <div className="flex flex-col items-center justify-between gap-7 lg:flex-row">

              {/* Organisaties en registraties */}
              <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-5 lg:justify-start">
                {organisaties.map((item) => (
                  <ExternalLink
                    key={item.label}
                    href={item.href}
                    className="group text-center transition-colors duration-200 lg:text-left"
                  >
                    <div className="font-cinzel text-xs uppercase tracking-[0.08em] text-cream/90 group-hover:text-blush">
                      {item.label}
                    </div>
                    <div className="mt-1 font-sans text-[10px] text-cream/50">
                      {item.sub}
                    </div>
                  </ExternalLink>
                ))}
              </div>

              {/* Juridische links en copyright */}
              <div className="flex flex-col items-center gap-4 lg:items-end">
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 font-sans text-xs">
                  <Link
                    href="/privacy-policy/"
                    className="text-cream/60 transition-colors hover:text-blush"
                  >
                    Privacy Policy
                  </Link>

                  <span className="text-cream/20">|</span>

                  <Link
                    href="/cookie-policy/"
                    className="text-cream/60 transition-colors hover:text-blush"
                  >
                    Cookie Policy
                  </Link>

                  <span className="text-cream/20">|</span>

                  <Link
                    href="/algemene-voorwaarden/"
                    className="text-cream/60 transition-colors hover:text-blush"
                  >
                    Algemene Voorwaarden
                  </Link>
                </div>

                <p className="text-center font-sans text-xs leading-relaxed text-cream/45 lg:text-right">
                  &copy; {currentYear} Marley&apos;s Kraamzorg. Webdesign door{" "}
                  <ExternalLink
                    href="https://www.webboostpartner.nl/"
                    className="underline underline-offset-4 transition-colors hover:text-blush"
                  >
                    Webboostpartner
                  </ExternalLink>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
