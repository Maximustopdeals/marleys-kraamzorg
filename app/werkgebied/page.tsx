import type { Metadata } from "next";
import Link from "next/link";
import Accordion from "@/components/Accordion";
import { werkgebieden } from "@/data/werkgebieden";

export const metadata: Metadata = {
  title: "Werkgebied | Kraamzorg Rotterdam en omgeving",
  description:
    "Marley's Kraamzorg biedt persoonlijke kraamzorg in Rotterdam, Capelle aan den IJssel, Barendrecht, Gouda en omliggende plaatsen. Ontdek het werkgebied.",
  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },
  alternates: {
    canonical: "https://www.marleyskraamzorg.nl/werkgebied/",
  },
  openGraph: {
    title: "Werkgebied | Marley's Kraamzorg",
    description:
      "Ontdek in welke plaatsen Marley's Kraamzorg persoonlijke kraamzorg aanbiedt. Eén vertrouwd gezicht, met aandacht voor moeder, baby en gezin.",
    url: "https://www.marleyskraamzorg.nl/werkgebied/",
    siteName: "Marley's Kraamzorg",
    locale: "nl_NL",
    type: "website",
    images: [
      {
        url: "https://www.marleyskraamzorg.nl/images/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Marley's Kraamzorg",
      },
    ],
  },
};

const areaFAQ = [
  {
    question: "In welke regio biedt Marley's Kraamzorg kraamzorg aan?",
    answer:
      "Ik bied persoonlijke kraamzorg in Rotterdam en verschillende omliggende plaatsen. Op deze pagina vind je het overzicht van mijn werkgebieden en kun je per plaats meer informatie lezen.",
  },
  {
    question: "Wat als ik net buiten het genoemde werkgebied woon?",
    answer:
      "Neem gerust contact met me op. Dan bespreken we je woonplaats en bekijken we samen of ik iets voor je kan betekenen.",
  },
  {
    question: "Krijg ik tijdens mijn kraamperiode één vaste kraamverzorgende?",
    answer:
      "Ja. Persoonlijke aandacht en continuïteit vind ik belangrijk. Je hebt bij Marley&apos;s Kraamzorg één vertrouwd gezicht: mij, Lisa. Zo weet je wie er bij je thuis komt en bij wie je terechtkunt met je vragen.",
  },
  {
    question: "Hoe kan ik kraamzorg aanvragen?",
    answer:
      "Je kunt vrijblijvend contact met me opnemen via de contactpagina. We bespreken je uitgerekende datum, je wensen en de mogelijkheden voor kraamzorg in jouw woonplaats.",
  },
];

const featuredArea = werkgebieden.find(
  (area) => area.slug === "rotterdam",
);

const otherAreas = werkgebieden.filter(
  (area) => area.slug !== "rotterdam",
);

export default function WerkgebiedPage() {
  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#FDF9F4]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 -z-10 select-none font-cinzel text-[28rem] leading-none text-[#9A1E61]/[0.035] sm:-right-12 sm:text-[34rem] lg:right-0 lg:top-[-8rem] lg:text-[42rem]"
        >
          M
        </div>

        <div className="mx-auto grid min-h-[610px] max-w-[1600px] items-center gap-14 px-6 py-24 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-16 lg:py-32">
          <div className="relative max-w-3xl">
            <span className="inline-flex items-center gap-4 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9A1E61]">
              <span className="h-px w-10 bg-[#9A1E61]/60" />
              Mijn werkgebied
            </span>

            <h1 className="mt-8 max-w-3xl font-cinzel text-4xl leading-[1.2] text-[#9A1E61] sm:text-5xl lg:text-[4.25rem]">
              Persoonlijke kraamzorg, dichtbij huis.
            </h1>

            <p className="mt-8 max-w-xl font-sans text-base leading-[1.95] text-[#4A1A3D]/75 sm:text-lg">
              De eerste dagen met je baby zijn bijzonder. In Rotterdam en
              omliggende plaatsen bied ik persoonlijke kraamzorg, met
              aandacht voor jou, je baby en de rest van je gezin.
            </p>

            <p className="mt-5 max-w-xl font-sans text-sm leading-[1.9] text-[#4A1A3D]/65">
              Bekijk hieronder mijn werkgebieden en ontdek wat Marley&apos;s
              Kraamzorg in jouw woonplaats voor je kan betekenen.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/contact/"
                className="inline-flex min-h-14 items-center justify-center bg-[#9A1E61] px-8 font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-[#4A1A3D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A1E61]"
              >
                Neem contact op
              </Link>

              <a
                href="#werkgebieden"
                className="inline-flex min-h-12 items-center gap-3 border-b border-[#9A1E61]/35 font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A1A3D] transition-colors hover:border-[#9A1E61] hover:text-[#9A1E61] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A1E61]"
              >
                Bekijk de plaatsen
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div className="relative border border-[#9A1E61]/20 bg-white p-7 sm:p-10 lg:p-12">
              <div
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-20 w-20 border-r border-t border-[#9A1E61]/50"
              />

              <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A1E61]">
                Marley&apos;s Kraamzorg
              </span>

              <div className="mt-10 border-l-2 border-[#9A1E61] pl-6">
                <p className="font-cinzel text-3xl leading-snug text-[#4A1A3D] sm:text-4xl">
                  Eén vertrouwd gezicht.
                </p>
                <p className="mt-4 font-cinzel text-2xl leading-snug text-[#9A1E61] sm:text-3xl">
                  Aandacht voor jullie samen.
                </p>
              </div>

              <p className="mt-9 max-w-sm font-sans text-sm leading-[1.9] text-[#4A1A3D]/70">
                Geen wisselende gezichten, maar persoonlijke begeleiding
                die aansluit bij jullie gezin en de kraamperiode die voor
                jullie ligt.
              </p>

              <div className="mt-12 flex items-end justify-between border-t border-[#4A1A3D]/15 pt-6">
                <span className="font-cinzel text-xl text-[#9A1E61]">
                  Lisa
                </span>
                <span className="font-sans text-[9px] uppercase tracking-[0.2em] text-[#4A1A3D]/50">
                  Marley&apos;s Kraamzorg
                </span>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute -bottom-4 -left-4 -z-10 h-full w-full border border-[#9A1E61]/15"
            />
          </div>
        </div>
      </section>

      {/* WERKGEBIEDEN */}
      <section
        id="werkgebieden"
        className="scroll-mt-24 bg-white py-24 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <span className="inline-flex items-center gap-4 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A1E61]">
                <span className="h-px w-9 bg-[#9A1E61]/60" />
                Waar ik werkzaam ben
              </span>

              <h2 className="mt-7 max-w-xl font-cinzel text-3xl leading-[1.3] text-[#9A1E61] sm:text-4xl lg:text-5xl">
                Kraamzorg in jouw omgeving
              </h2>
            </div>

            <p className="max-w-2xl font-sans text-base leading-[1.95] text-[#4A1A3D]/70 lg:ml-auto">
              Vanuit Rotterdam bied ik kraamzorg in meerdere plaatsen in
              de omgeving. Iedere plaats heeft een eigen regiopagina met
              meer informatie over mijn dienstverlening en de lokale
              omgeving.
            </p>
          </div>

          {featuredArea && (
            <article className="relative mt-16 overflow-hidden bg-[#4A1A3D] text-white sm:mt-20">
              <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
                <div className="relative flex min-h-[310px] flex-col justify-between overflow-hidden p-8 sm:p-12 lg:p-14">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F5C8D8]">
                    Mijn belangrijkste werkgebied
                  </span>

                  <div
                    aria-hidden="true"
                    className="absolute -bottom-16 -right-4 font-cinzel text-[19rem] leading-none text-white/[0.045]"
                  >
                    01
                  </div>

                  <div className="relative mt-16">
                    <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#F5C8D8]/80">
                      Regio
                    </p>
                    <h3 className="mt-3 font-cinzel text-4xl text-white sm:text-5xl">
                      {featuredArea.naam}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-col justify-center border-t border-white/15 p-8 sm:p-12 lg:border-l lg:border-t-0 lg:p-14">
                  <p className="font-cinzel text-2xl leading-snug text-white sm:text-3xl">
                    Persoonlijke kraamzorg in Rotterdam.
                  </p>

                  <p className="mt-6 max-w-xl font-sans text-sm leading-[1.95] text-white/75">
                    {featuredArea.lead}
                  </p>

                  <Link
                    href={`/werkgebied/${featuredArea.slug}/`}
                    className="mt-9 inline-flex min-h-12 w-fit items-center gap-4 border-b border-[#F5C8D8]/50 pb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:text-[#F5C8D8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    Bekijk kraamzorg in Rotterdam
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </div>
            </article>
          )}

          <div className="mt-20 border-t border-[#4A1A3D]/15 lg:mt-24">
            <div className="grid gap-5 border-b border-[#4A1A3D]/15 py-6 sm:grid-cols-[75px_1fr] sm:items-center sm:gap-10">
              <span className="font-cinzel text-xs uppercase tracking-[0.18em] text-[#9A1E61]">
                Overzicht
              </span>
              <p className="font-sans text-[10px] uppercase tracking-[0.18em] text-[#4A1A3D]/50">
                De overige plaatsen waar ik kraamzorg aanbied
              </p>
            </div>

            {otherAreas.map((area, index) => (
              <article
                key={area.slug}
                className="group grid gap-5 border-b border-[#4A1A3D]/15 py-8 transition-colors duration-300 sm:grid-cols-[75px_minmax(0,0.9fr)_minmax(0,1.1fr)] sm:items-center sm:gap-10 lg:py-10"
              >
                <span className="font-cinzel text-2xl text-[#9A1E61]/55 transition-colors group-hover:text-[#9A1E61]">
                  {String(index + 2).padStart(2, "0")}
                </span>

                <div>
                  <h3 className="font-cinzel text-xl leading-snug text-[#4A1A3D] transition-colors group-hover:text-[#9A1E61] sm:text-2xl">
                    {area.naam}
                  </h3>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#4A1A3D]/55">
                    {area.lead}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-5 sm:justify-end">
                  <span className="hidden max-w-xs font-sans text-xs leading-relaxed text-[#4A1A3D]/60 sm:block">
                    Persoonlijke kraamzorg met één vast gezicht.
                  </span>

                  <Link
                    href={`/werkgebied/${area.slug}/`}
                    aria-label={`Bekijk kraamzorg in ${area.naam}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#9A1E61]/30 font-sans text-lg text-[#9A1E61] transition-all duration-300 group-hover:border-[#9A1E61] group-hover:bg-[#9A1E61] group-hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A1E61]"
                  >
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PERSOONLIJKE BENADERING */}
      <section className="bg-[#FDF9F4] py-24 sm:py-28 lg:py-32">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-24 lg:px-16">
          <div className="relative">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A1E61]">
              Persoonlijk en vertrouwd
            </span>

            <h2 className="mt-7 max-w-xl font-cinzel text-3xl leading-[1.3] text-[#9A1E61] sm:text-4xl lg:text-5xl">
              Waar je ook woont, persoonlijke aandacht staat voorop.
            </h2>
          </div>

          <div className="border-l border-[#9A1E61]/30 pl-7 sm:pl-10">
            <p className="font-sans text-base leading-[2] text-[#4A1A3D]/75">
              Een kraamperiode is voor ieder gezin anders. Daarom vind ik
              het belangrijk om niet alleen naar de zorgvraag te kijken,
              maar ook naar jullie wensen, vragen en thuissituatie.
            </p>

            <p className="mt-6 font-sans text-base leading-[2] text-[#4A1A3D]/75">
              Of je nu in Rotterdam woont of in een van de omliggende
              plaatsen, bij Marley&apos;s Kraamzorg staat een persoonlijke
              benadering centraal. Samen kijken we wat bij jullie past.
            </p>

            <Link
              href="/over-mij/"
              className="mt-9 inline-flex min-h-12 items-center gap-4 border-b border-[#9A1E61]/40 pb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4A1A3D] transition-colors hover:border-[#9A1E61] hover:text-[#9A1E61] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A1E61]"
            >
              Lees meer over Lisa
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-24 sm:py-28 lg:py-36">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-16">
          <div>
            <span className="inline-flex items-center gap-4 font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9A1E61]">
              <span className="h-px w-9 bg-[#9A1E61]/60" />
              Veelgestelde vragen
            </span>

            <h2 className="mt-7 max-w-md font-cinzel text-3xl leading-[1.3] text-[#9A1E61] sm:text-4xl lg:text-5xl">
              Meer weten over mijn werkgebied?
            </h2>

            <p className="mt-7 max-w-md font-sans text-sm leading-[1.95] text-[#4A1A3D]/70">
              Staat jouw woonplaats er niet bij of heb je een andere
              vraag? Neem gerust contact met me op. Ik denk graag met je
              mee.
            </p>

            <Link
              href="/contact/"
              className="mt-8 inline-flex min-h-12 items-center gap-4 border-b border-[#9A1E61]/40 pb-2 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4A1A3D] transition-colors hover:border-[#9A1E61] hover:text-[#9A1E61] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A1E61]"
            >
              Stel je vraag
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="border-t border-[#4A1A3D]/15">
            <Accordion items={areaFAQ} />
          </div>
        </div>
      </section>

      {/* AFSLUITENDE CTA */}
      <section className="mb-16 bg-[#4A1A3D] px-6 py-20 text-white sm:mb-24 sm:px-10 sm:py-24 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-[1600px] gap-10 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16">
          <div>
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F5C8D8]">
              Marley&apos;s Kraamzorg
            </span>

            <h2 className="mt-6 max-w-3xl font-cinzel text-3xl leading-[1.3] text-white sm:text-4xl lg:text-5xl">
              Samen kijken naar een fijne start met je baby.
            </h2>

            <p className="mt-6 max-w-2xl font-sans text-sm leading-[1.95] text-white/70">
              Ben je op zoek naar persoonlijke kraamzorg in jouw
              woonplaats? Ik maak graag kennis met je en bespreek samen
              de mogelijkheden.
            </p>
          </div>

          <Link
            href="/contact/"
            className="inline-flex min-h-14 w-fit items-center justify-center border border-[#F5C8D8]/60 px-8 font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#4A1A3D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            Neem contact op
            <span aria-hidden="true" className="ml-5 text-base">
              ↗
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}