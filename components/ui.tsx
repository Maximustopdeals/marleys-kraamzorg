import type { ReactNode } from "react";
import Link from "next/link";
import type { FaqItem } from "@/data/werkgebieden";

export const SITE_URL = "https://www.marleyskraamzorg.nl";
export const applicationUrl =
  "https://marleyskraamzorg.mijngeboortezorg.nl/Aanvragen/kraamzorg?mode=frame";
export const phoneHref = "tel:+31645041484";
export const phoneLabel = "06 45041484";

export const ring =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";
export const ringLight =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

export function Eyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p className="mb-6 flex items-center gap-3">
      <span
        className={`h-px w-10 ${light ? "bg-[#F5C8D8]/70" : "bg-primary/60"}`}
        aria-hidden="true"
      />
      <span
        className={`font-cinzel text-xs uppercase tracking-[0.22em] ${
          light ? "text-[#F5C8D8]" : "text-primary"
        }`}
      >
        {children}
      </span>
    </p>
  );
}

export function SolidButton({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const className = `inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-8 font-cinzel text-xs uppercase tracking-[0.13em] text-white shadow-[0_12px_30px_rgba(154,30,97,0.16)] transition-colors duration-300 hover:bg-primary-hover ${ring}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
        <span className="sr-only"> (opent in een nieuw venster)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function OutlineButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-primary/40 px-8 font-cinzel text-xs uppercase tracking-[0.13em] text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white ${ring}`}
    >
      {children}
    </Link>
  );
}

export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Kruimelpad" className="mb-10">
      <ol className="flex flex-wrap items-center gap-3 font-sans text-sm text-[#4A1A3D]/80">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-3">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className={`underline-offset-4 hover:underline ${ring}`}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-primary">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Native accordion: geen JavaScript nodig, volledig indexeerbaar. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-primary/20">
      {items.map((faq) => (
        <details key={faq.q} className="group border-b border-primary/20 py-6 sm:py-7">
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden ${ring}`}
          >
            <h3 className="font-cinzel text-base font-normal leading-[1.6] text-primary sm:text-lg">
              {faq.q}
            </h3>
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 text-primary transition-all duration-300 group-open:rotate-45 group-open:bg-primary group-open:text-white motion-reduce:transition-none"
              aria-hidden="true"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="max-w-2xl pb-2 pr-12 pt-5 font-sans text-base leading-[1.9] text-black/80">
            {faq.a}
          </p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}