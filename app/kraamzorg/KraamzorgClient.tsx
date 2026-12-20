"use client";

import type { ReactNode } from "react";
import Link from "next/link";

const applicationUrl =
  "https://marleyskraamzorg.mijngeboortezorg.nl/Aanvragen/kraamzorg?mode=frame";

const phoneNumber = "tel:+31645041484";

const carePoints = [
  {
    number: "01",
    title: "Babyverzorging in de kraamweek",
    text: "Ik help je bij de dagelijkse verzorging van je baby. Van verschonen en wassen tot het herkennen van signalen en het leren kennen van je kindje.",
  },
  {
    number: "02",
    title: "Herstel na de bevalling",
    text: "Na de bevalling heeft je lichaam tijd nodig om te herstellen. Ik houd aandacht voor hoe het met je gaat en ondersteun je tijdens de kraamweek.",
  },
  {
    number: "03",
    title: "Borstvoeding en flesvoeding",
    text: "Ik geef praktische begeleiding bij het voeden van je baby. We kijken samen wat bij jullie past en waar je behoefte aan hebt.",
  },
  {
    number: "04",
    title: "Partner en andere kinderen",
    text: "Ook je partner en eventuele andere kinderen maken deel uit van de kraamperiode. Ik help om samen een vertrouwde start te maken.",
  },
];

const specialSituations = [
  {
    number: "01",
    title: "Na een thuisbevalling",
    text: "Na een thuisbevalling zijn rust en vertrouwdheid belangrijk. Ik ondersteun je bij de verzorging van je baby, je herstel en de eerste dagen samen.",
  },
  {
    number: "02",
    title: "Na een ziekenhuisbevalling",
    text: "De overgang naar huis kan wennen zijn. Ik help je thuis vertrouwd te raken met de verzorging van je baby en kijk samen met jou wat er nodig is.",
  },
  {
    number: "03",
    title: "Als je alleenstaand ouder bent",
    text: "Als je de kraamperiode alleen doormaakt, kan extra praktische ondersteuning prettig zijn. Ik besteed aandacht aan jouw vragen, de babyverzorging en de dagelijkse dingen die op je afkomen.",
  },
  {
    number: "04",
    title: "Na een vroeggeboorte",
    text: "Na een vroeggeboorte kan de thuiskomst veel vragen oproepen. Ik stem mijn begeleiding af op de afspraken en adviezen van de betrokken zorgverleners.",
  },
];

const registrationSteps = [
  {
    number: "01",
    title: "Je meldt je aan",
    text: "Via het online aanmeldformulier geef je je gegevens en uitgerekende datum door.",
  },
  {
    number: "02",
    title: "We maken persoonlijk kennis",
    text: "We bespreken jouw wensen, verwachtingen en eventuele vragen over de kraamperiode.",
  },
  {
    number: "03",
    title: "We bereiden de kraamweek voor",
    text: "Samen kijken we naar de praktische voorbereiding, zodat je weet wat je kunt verwachten.",
  },
];

type Faq = {
  q: string;
  a: string;
  link?: {
    href: string;
    label: string;
  };
};

const faqs: Faq[] = [
  {
    q: "Wat houdt persoonlijke kraamzorg precies in?",
    a: "Persoonlijke kraamzorg betekent dat je tijdens de hele kraamperiode begeleiding krijgt van één vaste kraamverzorgende. Ik help bij de verzorging van je baby en je herstel, en geef praktische uitleg en ondersteuning bij voeding.",
  },
  {
    q: "Wat doet een kraamverzorgende tijdens de kraamweek?",
    a: "Een kraamverzorgende helpt thuis bij de verzorging van moeder en baby, houdt in de gaten hoe het met jullie gaat en geeft uitleg en advies. Daarbij werkt zij samen met je verloskundige.",
  },
  {
    q: "Hoeveel uur kraamzorg krijg ik?",
    a: "Je hebt recht op minimaal 24 en maximaal 80 uur kraamzorg. Het aantal uren wordt afgestemd op jouw zorgbehoefte en de indicatie. Tijdens de intake bespreken we wat bij jouw situatie past.",
  },
  {
    q: "Wordt kraamzorg vergoed door de zorgverzekering?",
    a: "Kraamzorg valt onder de basisverzekering. Je betaalt wel een wettelijke eigen bijdrage per uur: € 5,70 in 2026 en € 6,00 vanaf 1 januari 2027. Een aanvullende verzekering kan deze bijdrage geheel of gedeeltelijk vergoeden. Controleer hiervoor de voorwaarden van je polis.",
  },
  {
    q: "Wanneer kan ik het beste kraamzorg aanvragen?",
    a: "Je kunt je bij voorkeur vanaf de twaalfde zwangerschapsweek aanmelden. Zo is er voldoende tijd om kennis te maken en de mogelijkheden en beschikbaarheid te bespreken. Wacht bij voorkeur niet te lang met aanmelden.",
  },
  {
    q: "Krijg ik bij Marley's Kraamzorg steeds dezelfde kraamverzorgende?",
    a: "Ja, Lisa is tijdens de kraamperiode je vaste kraamverzorgende. Zo heb je één vertrouwd gezicht en kan de begeleiding goed aansluiten op jouw gezin.",
  },
  {
    q: "Kan ik kraamzorg aanvragen na een ziekenhuisbevalling?",
    a: "Ja. Ook na een ziekenhuisbevalling kan ik je thuis begeleiden. We kijken samen wat je nodig hebt om vertrouwd te raken met de verzorging van je baby en de nieuwe situatie.",
  },
  {
    q: "In welke plaatsen biedt Marley's Kraamzorg zorg?",
    a: "Ik bied kraamzorg in de plaatsen die op mijn werkgebiedpagina staan. Bekijk het overzicht van alle plaatsen waar ik kraamzorg aanbied.",
    link: {
      href: "/werkgebied/",
      label: "Bekijk mijn werkgebied",
    },
  },
];

function SectionEyebrow({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <span
        className={`h-px w-10 ${
          light ? "bg-[#F5C8D8]/70" : "bg-primary/60"
        }`}
        aria-hidden="true"
      />
      <p
        className={`font-cinzel text-[10px] uppercase tracking-[0.24em] ${
          light ? "text-[#F5C8D8]" : "text-primary"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

function PrimaryButton({
  href,
  children,
  external = false,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const className =
    "inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-8 py-4 font-cinzel text-[11px] uppercase tracking-[0.16em] text-white shadow-[0_12px_30px_rgba(154,30,97,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

  if (external) {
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

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export default function KraamzorgClient() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#FDF9F4] pb-28 pt-32 sm:pb-32 lg:pb-40 lg:pt-40">
        <div
          className="pointer-events-none absolute -left-48 -top-32 -z-10 h-[600px] w-[600px] rounded-full bg-[#F5C8D8]/15 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -bottom-48 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-primary/[0.035] blur-3xl"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-[1500px] px-6 md:px-10 lg:px-14">
          <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
            <div className="relative z-10 max-w-3xl">
              <SectionEyebrow>Kraamzorg thuis</SectionEyebrow>

              <h1 className="max-w-[850px] font-cinzel text-[2.45rem] leading-[1.25] text-primary sm:text-5xl lg:text-[4.15rem]">
                Persoonlijke kraamzorg
                <span className="mt-2 block text-[#4A1A3D]">
                  met één vast gezicht.
                </span>
              </h1>

              <div className="mt-8 h-px w-20 bg-primary/40" />

              <p className="mt-8 max-w-[610px] font-sans text-lg leading-[1.9] text-[#4A1A3D]/85">
                De eerste dagen met je baby zijn bijzonder en brengen veel
                nieuwe indrukken met zich mee. Met persoonlijke kraamzorg van
                Marley’s Kraamzorg krijg je begeleiding van één vaste
                kraamverzorgende. Zo is er ruimte voor aandacht, vertrouwen en
                een rustige start met je gezin.
              </p>

              <p className="mt-5 max-w-[610px] font-sans text-base leading-[1.9] text-[#4A1A3D]/75">
                Lisa biedt persoonlijke en professionele kraamzorg in Rotterdam
                en omgeving, met aandacht voor jouw herstel, de verzorging van
                je baby en alles wat er in jullie gezin speelt.
              </p>

              <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <PrimaryButton href={applicationUrl} external>
                  Kraamzorg aanvragen
                </PrimaryButton>

                <a
                  href={phoneNumber}
                  className="inline-flex min-h-12 items-center border-b border-primary/40 px-1 font-cinzel text-[11px] uppercase tracking-[0.15em] text-[#4A1A3D] transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Bel Lisa: 06 45041484
                </a>
              </div>

              <div className="mt-12 grid max-w-[850px] grid-cols-2 gap-x-6 gap-y-7 border-t border-[#4A1A3D]/15 pt-7 lg:grid-cols-4 lg:gap-6">
                <div>
                  <p className="font-cinzel text-2xl text-primary">01</p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#4A1A3D]/75">
                    Eén vaste kraamverzorgende
                  </p>
                </div>

                <div>
                  <p className="font-cinzel text-2xl text-primary">12+</p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#4A1A3D]/75">
                    Jaar ervaring
                  </p>
                </div>

                <div>
                  <p className="font-cinzel text-2xl text-primary">♡</p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#4A1A3D]/75">
                    Aandacht voor het hele gezin
                  </p>
                </div>

                <div>
                  <p className="font-cinzel text-2xl text-primary">KCKZ</p>
                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#4A1A3D]/75">
                    Gecertificeerd
                  </p>
                </div>
              </div>
            </div>

            {/* Beeldloze M-compositie */}
            <div className="relative mx-auto flex min-h-[360px] w-full max-w-[570px] items-center justify-center sm:min-h-[470px] lg:min-h-[590px]">
              <div
                className="absolute inset-x-8 inset-y-5 border border-primary/20 sm:inset-x-12 sm:inset-y-8"
                aria-hidden="true"
              />

              <div
                className="absolute inset-x-14 inset-y-11 border border-primary/[0.08] sm:inset-x-20 sm:inset-y-16"
                aria-hidden="true"
              />

              <div
                className="pointer-events-none absolute inset-0 flex select-none items-center justify-center overflow-hidden"
                aria-hidden="true"
              >
                <span className="translate-y-[-2%] font-cinzel text-[18rem] leading-none text-primary/[0.13] sm:text-[23rem] lg:text-[27rem]">
                  M
                </span>
              </div>

              <div className="relative z-10 flex flex-col items-center px-8 text-center">
                <span className="mb-5 h-12 w-px bg-primary/45" />

                <p className="font-cinzel text-[10px] uppercase tracking-[0.32em] text-primary sm:text-xs">
                  Marley’s Kraamzorg
                </p>

                <div className="mt-7 flex items-center gap-4">
                  <span className="h-px w-10 bg-primary/40 sm:w-16" />
                  <span className="font-cinzel text-sm tracking-[0.28em] text-primary/70">
                    ROTTERDAM
                  </span>
                  <span className="h-px w-10 bg-primary/40 sm:w-16" />
                </div>

                <p className="mt-9 max-w-[300px] font-cinzel text-2xl leading-[1.6] text-[#4A1A3D] sm:text-3xl">
                  Aandacht voor
                  <span className="block text-primary">
                    een nieuw begin.
                  </span>
                </p>

                <span className="mt-8 h-12 w-px bg-primary/45" />
              </div>

              <span
                className="absolute left-0 top-1/4 hidden -rotate-90 font-cinzel text-[9px] uppercase tracking-[0.28em] text-primary/65 sm:block"
                aria-hidden="true"
              >
                Persoonlijk · Vertrouwd
              </span>

              <span
                className="absolute bottom-1 right-0 hidden rotate-90 font-cinzel text-[9px] uppercase tracking-[0.28em] text-primary/65 sm:block"
                aria-hidden="true"
              >
                Met aandacht
              </span>

              <span
                className="absolute -bottom-5 right-5 font-cinzel text-[9px] uppercase tracking-[0.24em] text-primary/60 sm:right-12"
                aria-hidden="true"
              >
                Eén vertrouwd gezicht
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* WAT PERSOONLIJKE KRAAMZORG INHOUDT */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
            <div>
              <SectionEyebrow>Zorg die bij jullie past</SectionEyebrow>

              <h2 className="font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[3.15rem]">
                Wat persoonlijke
                <span className="mt-2 block">kraamzorg inhoudt.</span>
              </h2>

              <div className="mt-8 h-px w-16 bg-primary/40" />
            </div>

            <div className="max-w-3xl lg:pt-10">
              <p className="font-sans text-lg leading-[1.9] text-[#4A1A3D]/85">
                Geen gezin is hetzelfde. Daarom kijk ik tijdens de kraamweek
                naar wat jij, je baby en je gezin nodig hebben. Soms heb je
                behoefte aan praktische hulp, soms wil je vooral even overleggen
                of rustig oefenen met de verzorging van je kindje.
              </p>

              <p className="mt-6 font-sans text-base leading-[1.9] text-[#4A1A3D]/75">
                Als zelfstandige kraamverzorgende ben ik je vaste aanspreekpunt.
                Je hoeft dus niet telkens opnieuw uit te leggen wat voor jullie
                belangrijk is. Zo kan ik mijn begeleiding goed laten aansluiten
                op jouw gezin.
              </p>

              <div className="mt-9 flex items-center gap-4">
                <span
                  className="h-px w-12 bg-primary/50"
                  aria-hidden="true"
                />
                <Link
                  href="/over-mij/"
                  className="font-cinzel text-[11px] uppercase tracking-[0.16em] text-primary transition-colors hover:text-[#4A1A3D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Leer Lisa kennen
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-20 border-t border-[#4A1A3D]/15 lg:mt-24">
            {carePoints.map((point) => (
              <article
                key={point.number}
                className="grid gap-5 border-b border-[#4A1A3D]/15 py-9 sm:grid-cols-[75px_minmax(0,0.85fr)_minmax(0,1.15fr)] sm:items-start sm:gap-10 lg:py-11"
              >
                <span className="font-cinzel text-2xl text-primary/60">
                  {point.number}
                </span>

                <h3 className="font-cinzel text-xl leading-snug text-primary sm:text-2xl">
                  {point.title}
                </h3>

                <p className="max-w-2xl font-sans text-base leading-[1.9] text-[#4A1A3D]/75">
                  {point.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* KRAAMZORG IN VERSCHILLENDE SITUATIES */}
      <section className="relative overflow-hidden bg-[#4A1A3D] py-24 text-white sm:py-32">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full border border-white/[0.07]"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -right-20 -top-20 h-[400px] w-[400px] rounded-full border border-white/[0.07]"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
            <div className="relative">
              <SectionEyebrow light>Iedere situatie is anders</SectionEyebrow>

              <h2 className="max-w-[600px] font-cinzel text-3xl leading-[1.35] text-white sm:text-4xl lg:text-[3.1rem]">
                Kraamzorg in jouw situatie:
                <span className="mt-2 block font-sans text-xl leading-[1.6] text-[#F5C8D8] sm:text-2xl lg:text-[1.75rem]">
                  Of je nu thuis bevalt, in het ziekenhuis ligt, alleen bent of
                  na een vroeggeboorte kraamzorg nodig hebt. Wij stemmen de zorg
                  af op jouw situatie.
                </span>
              </h2>

              <p className="mt-8 max-w-lg font-sans text-lg leading-[1.9] text-white/80">
                De kraamperiode verloopt niet bij iedereen hetzelfde. We
                bespreken vooraf wat jouw situatie vraagt. Waar nodig sluit
                mijn begeleiding aan op de adviezen en afspraken van je
                verloskundige of andere zorgverleners.
              </p>

              <div className="mt-12 border-l border-[#F5C8D8]/60 pl-6">
                <p className="font-cinzel text-xl leading-[1.6] text-[#F5C8D8]">
                  Eén vertrouwd gezicht, met aandacht voor wat op dat moment
                  belangrijk is.
                </p>
              </div>
            </div>

            <div className="border-t border-white/20">
              {specialSituations.map((situation) => (
                <article
                  key={situation.number}
                  className="grid gap-4 border-b border-white/20 py-8 sm:grid-cols-[60px_1fr] sm:gap-8 sm:py-9"
                >
                  <span className="font-cinzel text-xl text-[#F5C8D8]">
                    {situation.number}
                  </span>

                  <div>
                    <h3 className="font-cinzel text-xl leading-snug text-white sm:text-2xl">
                      {situation.title}
                    </h3>

                    <p className="mt-4 max-w-2xl font-sans text-base leading-[1.9] text-white/75">
                      {situation.text}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KRAAMZORG AANVRAGEN */}
      <section className="bg-[#FDF9F4] py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
            <div>
              <SectionEyebrow>De voorbereiding</SectionEyebrow>

              <h2 className="font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[3.2rem]">
                Kraamzorg aanvragen:
                <span className="mt-2 block font-sans text-xl leading-[1.6] text-[#4A1A3D] sm:text-2xl lg:text-[1.75rem]">
                  Zo werkt het.
                </span>
              </h2>

              <p className="mt-8 max-w-xl font-sans text-lg leading-[1.9] text-[#4A1A3D]/80">
                Wil je persoonlijke kraamzorg regelen? Meld je dan aan via het
                online aanmeldformulier. Daarna neem ik persoonlijk contact met
                je op om de mogelijkheden en jouw wensen te bespreken. Je kunt
                je bij voorkeur vanaf week 12 van je zwangerschap aanmelden.
              </p>

              <div className="mt-12">
                {registrationSteps.map((step) => (
                  <article
                    key={step.number}
                    className="grid grid-cols-[48px_1fr] gap-5 border-t border-[#4A1A3D]/15 py-7 last:border-b"
                  >
                    <span className="font-cinzel text-xl text-primary">
                      {step.number}
                    </span>

                    <div>
                      <h3 className="font-cinzel text-lg text-primary sm:text-xl">
                        {step.title}
                      </h3>

                      <p className="mt-3 max-w-lg font-sans text-sm leading-[1.9] text-[#4A1A3D]/75 sm:text-base">
                        {step.text}
                      </p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-10">
                <PrimaryButton href={applicationUrl} external>
                  Start je aanvraag
                </PrimaryButton>
              </div>
            </div>

            <div className="relative lg:ml-8">
              <div
                className="absolute -bottom-5 -left-5 h-full w-full border border-primary/30"
                aria-hidden="true"
              />

              <div className="relative bg-[#4A1A3D] px-8 py-12 text-white sm:px-12 sm:py-16 lg:px-14">
                <p className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#F5C8D8]">
                  Persoonlijk contact
                </p>

                <h3 className="mt-7 font-cinzel text-3xl leading-[1.35] text-white sm:text-4xl">
                  Eerst even
                  <span className="block text-[#F5C8D8]">
                    kennismaken?
                  </span>
                </h3>

                <p className="mt-7 font-sans text-base leading-[1.95] text-white/80">
                  Heb je vragen over kraamzorg, wil je weten of ik beschikbaar
                  ben of wil je jouw situatie bespreken? Neem gerust contact
                  met me op. Ik vertel je graag meer.
                </p>

                <div className="mt-10 border-t border-white/20 pt-8">
                  <p className="font-cinzel text-[10px] uppercase tracking-[0.2em] text-white/55">
                    Telefonisch bereikbaar
                  </p>

                  <a
                    href={phoneNumber}
                    className="mt-3 inline-block font-cinzel text-2xl text-white transition-colors hover:text-[#F5C8D8] sm:text-3xl"
                  >
                    06 45041484
                  </a>
                </div>

                <Link
                  href="/contact/"
                  className="mt-8 inline-flex items-center gap-4 border-b border-[#F5C8D8]/50 pb-2 font-cinzel text-[11px] uppercase tracking-[0.15em] text-[#F5C8D8] transition-colors hover:border-white hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Naar de contactpagina
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VEELGESTELDE VRAGEN */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
            <div className="lg:sticky lg:top-32 lg:h-fit">
              <SectionEyebrow>Goed om te weten</SectionEyebrow>

              <h2 className="font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[3.1rem]">
                Veelgestelde vragen
                <span className="mt-2 block font-sans text-xl leading-[1.6] text-[#4A1A3D] sm:text-2xl lg:text-[1.75rem]">
                  over persoonlijke kraamzorg.
                </span>
              </h2>

              <p className="mt-7 max-w-md font-sans text-base leading-[1.9] text-[#4A1A3D]/75">
                Wil je meer weten over persoonlijke kraamzorg, het aanvragen
                van kraamzorg of de begeleiding tijdens de kraamweek? Hieronder
                vind je antwoorden op veelgestelde vragen.
              </p>

              <div className="mt-10 border-t border-[#4A1A3D]/15 pt-7">
                <p className="font-cinzel text-lg text-primary">
                  Staat jouw vraag er niet bij?
                </p>

                <p className="mt-3 font-sans text-sm leading-[1.9] text-[#4A1A3D]/75">
                  Neem gerust contact met me op. Ik help je graag verder.
                </p>

                <a
                  href={phoneNumber}
                  className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 font-cinzel text-[10px] uppercase tracking-[0.16em] text-white transition-colors hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Bel Lisa
                </a>
              </div>
            </div>

            <div className="border-t border-[#4A1A3D]/15">
              {faqs.map((faq, index) => (
                <details
                  key={faq.q}
                  className="group border-b border-[#4A1A3D]/15 py-6 sm:py-8"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start gap-5">
                      <span className="pt-0.5 font-cinzel text-sm text-primary/65">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="font-cinzel text-base leading-[1.6] text-primary sm:text-lg">
                        {faq.q}
                      </span>
                    </span>

                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/25 text-primary transition-all duration-300 group-open:rotate-45 group-open:bg-primary group-open:text-white"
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

                  <div className="pb-2 pl-10 pr-12 pt-5 sm:pl-12">
                    <p className="max-w-2xl font-sans text-sm leading-[1.95] text-[#4A1A3D]/80 sm:text-base">
                      {faq.a}
                    </p>

                    {faq.link && (
                      <Link
                        href={faq.link.href}
                        className="mt-4 inline-flex border-b border-primary/40 pb-1 font-cinzel text-[10px] uppercase tracking-[0.15em] text-primary transition-colors hover:border-primary hover:text-[#4A1A3D] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                      >
                        {faq.link.label}
                      </Link>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AFSLUITENDE CTA */}
      <section className="bg-[#FDF9F4] py-24 sm:py-28">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="relative overflow-hidden border border-primary/15 bg-white px-8 py-14 sm:px-14 sm:py-16 lg:px-20 lg:py-20">
            <div
              className="pointer-events-none absolute -right-20 -top-32 h-[400px] w-[400px] rounded-full border border-primary/10"
              aria-hidden="true"
            />

            <div
              className="pointer-events-none absolute -right-8 -top-20 h-[300px] w-[300px] rounded-full border border-primary/10"
              aria-hidden="true"
            />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-16">
              <div className="max-w-3xl">
                <SectionEyebrow>Een fijne start samen</SectionEyebrow>

                <h2 className="font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[3.2rem]">
                  Op naar een
                  <span className="mt-2 block text-[#4A1A3D]">
                    vertrouwde kraamweek.
                  </span>
                </h2>

                <p className="mt-7 max-w-2xl font-sans text-base leading-[1.95] text-[#4A1A3D]/80 sm:text-lg">
                  Wil je weten wat Marley’s Kraamzorg voor jou en je gezin kan
                  betekenen? Ik maak graag persoonlijk kennis en bespreek
                  samen met jou de mogelijkheden.
                </p>
              </div>

              <div className="flex flex-col items-start gap-4 lg:items-end">
                <PrimaryButton href={applicationUrl} external>
                  Kraamzorg aanvragen
                </PrimaryButton>

                                <Link
                  href="/contact/"
                  className="inline-flex min-h-12 items-center justify-center border-b border-primary/40 px-2 font-cinzel text-[11px] uppercase tracking-[0.15em] text-[#4A1A3D] transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Eerst contact opnemen
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}