"use client";

import Image from "next/image";
import Link from "next/link";

const carePrinciples = [
  {
    number: "01",
    title: "Eén vertrouwd gezicht",
    text: "Tijdens de hele kraamperiode ben ik jouw vaste kraamverzorgende en aanspreekpunt. Zo ontstaat er ruimte om elkaar te leren kennen en kan ik mijn begeleiding goed laten aansluiten op jouw gezin.",
  },
  {
    number: "02",
    title: "Deskundige zorg aan huis",
    text: "Met 12 jaar ervaring in de kraamzorg ondersteun ik je bij de verzorging van je baby, je herstel na de bevalling en de borst- of flesvoeding. Ik geef uitleg en praktische adviezen die passen bij jullie situatie.",
  },
  {
    number: "03",
    title: "Aandacht voor jullie gezin",
    text: "Geen gezin is hetzelfde. Daarom kijk ik naar wat jullie nodig hebben en stem ik mijn kraamzorg af op jullie wensen, vragen en dagelijkse ritme.",
  },
];

const practicalSupport = [
  {
    number: "01",
    title: "Verzorging van je baby",
    text: "Ik help je vertrouwd te raken met de dagelijkse verzorging en geef uitleg waar je iets aan hebt.",
  },
  {
    number: "02",
    title: "Ondersteuning voor jou",
    text: "Er is aandacht voor jouw herstel, rust en vragen tijdens de eerste dagen na de bevalling.",
  },
  {
    number: "03",
    title: "Een fijne start samen",
    text: "Ik help om overzicht en vertrouwen te creëren, zodat je stap voor stap je weg kunt vinden met je baby.",
  },
];

const frequentlyAskedQuestions = [
  {
    question: "Wanneer moet ik kraamzorg in Rotterdam aanvragen?",
    answer: (
      <>
        Ik adviseer je om je vanaf de twaalfde week van je zwangerschap aan te
        melden. Zo kunnen we op tijd kennismaken en bespreken of ik beschikbaar
        ben rond je uitgerekende datum. Je kunt je aanmelden via het{" "}
        <Link
          href="/contact/"
          className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-hover"
        >
          contactformulier
        </Link>
        . Je mag me natuurlijk ook bellen of e-mailen.
      </>
    ),
  },
  {
    question: "Wat kost kraamzorg en wat wordt vergoed?",
    answer: (
      <>
        Kraamzorg valt onder de basisverzekering. Voor kraamzorg thuis betaal
        je wel een wettelijke eigen bijdrage. In 2026 bedraagt deze € 5,70 per
        uur. Vanaf 1 januari 2027 bedraagt de eigen bijdrage € 6,00 per uur.
        De wettelijke eigen bijdrage kan jaarlijks wijzigen. Afhankelijk van
        je aanvullende verzekering kun je deze geheel of gedeeltelijk vergoed
        krijgen. De vergoeding hangt af van je polis en de voorwaarden van je
        zorgverzekeraar. Controleer daarom altijd je eigen
        verzekeringsvoorwaarden.
      </>
    ),
  },
  {
    question: "Hoeveel uur kraamzorg krijg ik?",
    answer:
      "Je hebt volgens de wettelijke regeling recht op minimaal 24 en maximaal 80 uur kraamzorg. Ongeveer twee maanden voor je bevalling vindt meestal een intakegesprek plaats. Dan brengen we je situatie en zorgbehoefte in kaart en maken we een inschatting van het aantal uren. Na de bevalling wordt samen met de verloskundige bepaald hoeveel kraamzorg daadwerkelijk nodig is.",
  },
  {
    question: "Wat maakt jouw kraamzorg anders?",
    answer:
      "Je krijgt bij mij één vertrouwd gezicht tijdens de kraamperiode. Je hoeft dus niet steeds opnieuw kennis te maken met verschillende zorgverleners. Zo ontstaat er ruimte om elkaar te leren kennen en vertrouwen op te bouwen. Ik stem mijn begeleiding af op wat jij, je baby en je gezin nodig hebben.",
  },
  {
    question: "Ben je 24/7 bereikbaar?",
    answer:
      "Tijdens de kraamperiode vind ik het belangrijk dat je weet waar je terechtkunt met dringende vragen. Tijdens onze kennismaking vertel ik je hoe en wanneer je mij kunt bereiken. Zo weet je vooraf wat je van mijn bereikbaarheid mag verwachten.",
  },
  {
    question: "Met welke verloskundigen werk je samen?",
    answer:
      "Ik werk samen met verschillende verloskundigenpraktijken in de regio, waaronder Verloskundigen Zuidplas, IVE Verloskundigen en VIVE Verloskundigen. Een goede afstemming tussen de betrokken zorgverleners vind ik belangrijk voor een prettige kraamperiode.",
  },
  {
    question: "In welke wijken en plaatsen werk je?",
    answer: (
      <>
        Ik bied persoonlijke kraamzorg in Rotterdam en verschillende plaatsen
        in de omgeving. Op de pagina{" "}
        <Link
          href="/werkgebied/"
          className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-hover"
        >
          mijn werkgebied
        </Link>{" "}
        vind je een overzicht van de plaatsen waar ik werkzaam ben. Staat jouw
        woonplaats er niet bij? Neem gerust contact met me op om de
        mogelijkheden te bespreken.
      </>
    ),
  },
  {
    question: "Hoe lang werk je al als kraamverzorgende?",
    answer:
      "Ik werk inmiddels 12 jaar met veel liefde als kraamverzorgende. Iedere kraamweek verloopt anders en ieder gezin heeft eigen wensen en behoeften. Door goed te luisteren en mijn ervaring in te zetten, stem ik mijn begeleiding af op wat bij jullie past.",
  },
  {
    question: "Waarom heet het Marley’s Kraamzorg?",
    answer:
      "De naam Marley’s Kraamzorg komt van mijn dochtertje Marley. Haar naam heeft voor mij een heel persoonlijke betekenis. De liefde en verbondenheid die daarbij horen, zijn waarden die ik ook in mijn werk belangrijk vind.",
  },
];

export default function OverMijClient() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-[#FDF9F4] pb-20 pt-32 sm:pb-24 lg:pb-28 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-[#F5C8D8]/20 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-0 h-[420px] w-[420px] rounded-full bg-primary/5 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr,0.95fr] lg:gap-20">
            {/* Tekst */}
            <div className="order-2 max-w-2xl lg:order-1">
              <div className="mb-8 flex items-center justify-center gap-3 lg:justify-start">
                <span className="h-px w-9 bg-primary/50" />
                <span className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-primary">
                  Kraamzorg in Rotterdam
                </span>
              </div>

              <h1 className="font-cinzel text-4xl leading-[1.18] text-primary sm:text-5xl lg:text-[3.65rem]">
                Aangenaam, ik ben Lisa.
              </h1>

              <p className="mt-5 font-cinzel text-xl leading-relaxed text-black sm:text-2xl">
                Het gezicht achter Marley&apos;s Kraamzorg.
              </p>

              <p className="mt-7 max-w-xl font-sans text-lg leading-[1.8] text-black/75 sm:text-xl">
                Persoonlijke aandacht en deskundige zorg voor jou en je baby.
                Met één vertrouwd gezicht tijdens de bijzondere eerste dagen
                samen.
              </p>

              <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row lg:justify-start">
                <Link
                  href="/contact/"
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap rounded-full bg-primary px-8 font-cinzel text-xs uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-9"
                >
                  Plan een kennismaking
                </Link>

                <span className="font-sans text-sm text-black/60">
                  Kraamzorg in Rotterdam en omgeving
                </span>
              </div>

              <div className="mt-12 flex items-center justify-center gap-4 border-t border-primary/15 pt-6 sm:justify-start">
                <span className="font-cinzel text-3xl text-primary">12</span>
                <span className="max-w-[190px] font-sans text-xs leading-relaxed text-black/60">
                  jaar ervaring als gediplomeerd kraamverzorgende
                </span>
              </div>
            </div>

            {/* Foto en subtiel M-watermerk */}
            <div className="order-1 lg:order-2">
              <div className="relative mx-auto max-w-[470px] lg:mr-0 lg:ml-auto">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-2 -top-16 z-0 select-none font-cinzel text-[17rem] font-normal leading-none text-primary/[0.075] sm:text-[20rem] lg:-right-8 lg:-top-24 lg:text-[22rem]"
                >
                  M
                </span>

                <div
                  aria-hidden="true"
                  className="absolute -bottom-5 -right-5 z-0 h-[78%] w-[78%] border border-primary/25"
                />

                <div className="relative z-10 aspect-[4/4.7] overflow-hidden rounded-t-[48%] rounded-b-[1.5rem] bg-[#F5C8D8]/20">
                  <Image
                    src="/images/lisa.jpg"
                    alt="Lisa, oprichter en kraamverzorgende bij Marley’s Kraamzorg"
                    width={1145}
                    height={1374}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 90vw, 42vw"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="relative z-10 mt-8 flex translate-x-3 items-center justify-center gap-5 sm:translate-x-4">
                  <span className="h-px w-10 bg-primary/40" />

                  <div className="text-center">
                    <span className="block font-cinzel text-xl uppercase tracking-[0.12em] text-primary sm:text-2xl">
                      Lisa
                    </span>
                    <span className="mt-1 block font-sans text-[10px] uppercase tracking-[0.2em] text-black/60">
                      Oprichter &amp; kraamverzorgende
                    </span>
                  </div>

                  <span className="h-px w-10 bg-primary/40" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERSOONLIJK VERHAAL */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.78fr,1.22fr] lg:gap-24">
            <div className="relative">
              <div className="lg:sticky lg:top-32">
                <p className="mb-6 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
                  Mijn verhaal
                </p>

                <h2 className="max-w-lg font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[2.8rem]">
                  De persoon achter de kraamzorg.
                </h2>

                <div className="mt-8 h-px w-20 bg-primary/50" />

                <p className="mt-6 max-w-sm font-sans text-base leading-[1.85] text-black/65">
                  Achter iedere kraamweek zit een eigen verhaal. Ik vind het
                  bijzonder dat ik daar als kraamverzorgende deel van mag
                  uitmaken.
                </p>

                <div className="mt-10 hidden border-l border-primary/30 pl-5 lg:block">
                  <span className="block font-cinzel text-4xl text-primary/70">
                    Lisa
                  </span>
                  <span className="mt-1 block font-sans text-xs uppercase tracking-[0.16em] text-black/50">
                    Met aandacht voor ieder gezin
                  </span>
                </div>
              </div>
            </div>

            <div className="max-w-3xl">
              <div className="space-y-7 font-sans text-lg leading-[1.9] text-black/80">
                <p>
                  Mijn naam is{" "}
                  <strong className="font-semibold text-black">Lisa</strong>,
                  oprichter van Marley&apos;s Kraamzorg in Rotterdam. Ik werk
                  inmiddels 12 jaar als gediplomeerd kraamverzorgende en
                  begeleid gezinnen tijdens een bijzondere en vaak intensieve
                  periode. Ik vind het belangrijk dat ouders zich op hun gemak
                  voelen, vragen kunnen stellen en weten dat ze op mij kunnen
                  rekenen.
                </p>

                <p>
                  Als moeder van Sem, Mees en Marley weet ik hoe waardevol
                  persoonlijke aandacht en een vertrouwde omgeving zijn
                  wanneer je gezin groter wordt. Ieder gezin beleeft de eerste
                  dagen met een baby op zijn eigen manier. Daarom neem ik de
                  tijd om te luisteren en te kijken wat bij jullie past.
                </p>
              </div>

              <blockquote className="relative my-14 border-y border-primary/20 py-9 pl-7 sm:my-16 sm:py-11 sm:pl-10">
                <span
                  aria-hidden="true"
                  className="absolute -left-1 -top-5 font-cinzel text-6xl leading-none text-primary/30"
                >
                  “
                </span>

                <p className="max-w-2xl font-cinzel text-xl leading-[1.65] text-primary sm:text-2xl">
                  Goede kraamzorg begint voor mij met aandacht, vertrouwen en
                  het gevoel dat je jezelf kunt zijn.
                </p>
              </blockquote>

              <div className="space-y-7 font-sans text-lg leading-[1.9] text-black/80">
                <p>
                  In mijn werk combineer ik deskundigheid met een persoonlijke
                  benadering. Ik houd van een open sfeer, duidelijke
                  communicatie en een beetje spontaniteit. Je mag aangeven
                  waar je behoefte aan hebt en welke vragen er spelen. Samen
                  kijken we hoe ik jullie tijdens de kraamweek zo goed mogelijk
                  kan ondersteunen.
                </p>
              </div>

              {/* Afsluitende kennismakingslink: zonder tweede Lisa-vermelding */}
              <div className="mt-14 flex justify-end border-t border-primary/15 pt-8">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-3 font-cinzel text-xs uppercase tracking-[0.13em] text-primary transition-colors hover:text-primary-hover"
                >
                  Maak persoonlijk kennis
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WAT JE MAG VERWACHTEN */}
      <section className="relative overflow-hidden bg-[#FDF9F4] py-24 sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full border border-primary/[0.07]"
        />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr,0.72fr] lg:items-end lg:gap-20">
            <div>
              <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
                Wat je van mij mag verwachten
              </p>

              <h2 className="max-w-3xl font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[2.8rem]">
                Zorg die past bij jullie eerste dagen samen.
              </h2>
            </div>

            <p className="max-w-xl font-sans text-lg leading-[1.85] text-black/70">
              Een fijne kraamweek ziet er voor ieder gezin anders uit. Mijn
              kraamzorg sluit daarom aan op jullie situatie, met aandacht voor
              zowel de baby als de ouders.
            </p>
          </div>

          <div className="border-t border-primary/20">
            {carePrinciples.map((item) => (
              <article
                key={item.number}
                className="grid gap-5 border-b border-primary/20 py-9 sm:py-11 lg:grid-cols-[100px,0.8fr,1.2fr] lg:items-start lg:gap-10"
              >
                <span className="font-cinzel text-2xl text-primary/55">
                  {item.number}
                </span>

                <h3 className="max-w-xs font-cinzel text-xl leading-[1.45] text-primary sm:text-2xl">
                  {item.title}
                </h3>

                <p className="max-w-2xl font-sans text-base leading-[1.9] text-black/70">
                  {item.text}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-6 border-t border-primary/15 pt-9 sm:flex-row">
            <p className="max-w-md font-sans text-sm leading-relaxed text-black/60">
              Benieuwd hoe ik mijn kraamzorg in de praktijk vormgeef?
            </p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="/kraamzorg/"
                className="inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-8 font-cinzel text-xs uppercase tracking-[0.13em] text-white transition-colors duration-300 hover:bg-primary-hover"
              >
                Bekijk mijn kraamzorg
              </Link>

              <Link
                href="/contact/"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-primary/40 px-8 font-cinzel text-xs uppercase tracking-[0.13em] text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white"
              >
                Plan een kennismaking
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MARLEY'S KRAAMZORG FAMILIE */}
      <section className="relative isolate overflow-hidden bg-[#4A1A3D] py-24 text-white sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-36 h-[500px] w-[500px] rounded-full border border-white/[0.09]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-16 h-[330px] w-[330px] rounded-full border border-white/[0.09]"
        />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.9fr,1.1fr] lg:items-center lg:gap-24">
            <div>
              <p className="mb-6 font-cinzel text-xs uppercase tracking-[0.22em] text-[#F5C8D8]">
                Meer dan een kraamweek
              </p>

              <h2 className="max-w-xl font-cinzel text-3xl leading-[1.3] text-white sm:text-4xl lg:text-[2.8rem]">
                Marley&apos;s Kraamzorg
                <span className="mt-2 block font-cinzel font-normal text-[#F5C8D8]">
                  Familie
                </span>
              </h2>

              <div className="mt-9 h-px w-20 bg-[#F5C8D8]/70" />

              <p className="mt-7 max-w-sm font-sans text-base leading-[1.85] text-white/65">
                Een persoonlijke benadering, met ruimte voor vertrouwen,
                betrokkenheid en een eigen verhaal.
              </p>
            </div>

            <div className="max-w-2xl lg:border-l lg:border-white/15 lg:pl-12">
              <p className="font-sans text-lg leading-[1.9] text-white/90">
                Wanneer je kiest voor Marley&apos;s Kraamzorg, hoop ik dat je
                je welkom en vertrouwd voelt. Voor mij draait kraamzorg om
                meer dan de praktische ondersteuning tijdens de eerste dagen.
                Het gaat ook om betrokkenheid, aandacht en een band waarin
                ruimte is om jezelf te zijn.
              </p>

              <p className="mt-7 font-sans text-lg leading-[1.9] text-white/90">
                Daarom noem ik het graag de Marley&apos;s Kraamzorg Familie.
                Ook wanneer de kraamweek voorbij is, kijk ik met warmte terug
                op de gezinnen die ik heb mogen begeleiden.
              </p>

              <Link
                href="/contact/"
                className="mt-10 inline-flex min-h-14 items-center justify-center rounded-full border border-white/50 px-9 font-cinzel text-xs uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#4A1A3D]"
              >
                Ik maak graag kennis
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PRAKTISCHE BEGELEIDING */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-16 max-w-3xl">
            <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
              Wat kraamzorg thuis inhoudt
            </p>

            <h2 className="font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[2.8rem]">
              Aandacht voor jou, je baby en je gezin.
            </h2>

            <p className="mt-7 max-w-2xl font-sans text-lg leading-[1.85] text-black/70">
              Tijdens de kraamweek komt er veel op je af. Als
              kraamverzorgende bied ik praktische hulp en begeleiding bij je
              thuis, zodat je rustig kunt wennen aan je nieuwe situatie.
            </p>
          </div>

          <div className="grid gap-0 border-y border-primary/20 md:grid-cols-3">
            {practicalSupport.map((item, index) => (
              <article
                key={item.number}
                className={`py-9 md:px-7 lg:py-11 ${
                  index === 1
                    ? "border-y border-primary/20 md:border-x md:border-y-0"
                    : ""
                } ${index === 0 ? "md:pl-0 md:pr-8" : ""} ${
                  index === 2 ? "md:pl-8 md:pr-0" : ""
                }`}
              >
                <span className="font-cinzel text-2xl text-primary/55">
                  {item.number}
                </span>

                <h3 className="mt-6 font-cinzel text-xl leading-[1.4] text-primary sm:text-2xl">
                  {item.title}
                </h3>

                <p className="mt-4 font-sans text-base leading-[1.85] text-black/70">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* VEELGESTELDE VRAGEN */}
      <section
        id="veelgestelde-vragen"
        className="bg-[#FDF9F4] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr] lg:gap-24">
            <div>
              <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
                Goed om te weten
              </p>

              <h2 className="max-w-md font-cinzel text-3xl leading-[1.3] text-primary sm:text-4xl lg:text-[2.8rem]">
                Veelgestelde vragen.
              </h2>

              <p className="mt-7 max-w-sm font-sans text-base leading-[1.85] text-black/70 sm:text-lg">
                Misschien wil je eerst iets weten over mij of mijn manier van
                werken. Hieronder vind je antwoord op veelgestelde vragen
                over kraamzorg in Rotterdam.
              </p>

              <div className="mt-10 border-l-2 border-primary/30 py-2 pl-5">
                <p className="font-cinzel text-lg leading-relaxed text-primary">
                  Staat jouw vraag er niet bij?
                </p>
                <p className="mt-2 font-sans text-sm leading-relaxed text-black/60">
                  Ik help je graag persoonlijk verder.
                </p>
                <Link
                  href="/contact/"
                  className="mt-4 inline-flex items-center gap-2 font-cinzel text-xs uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-hover"
                >
                  Stel je vraag
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="border-t border-primary/20">
              {frequentlyAskedQuestions.map((item, index) => (
                <details
                  key={item.question}
                  open={index === 0}
                  className="group border-b border-primary/20 py-6 sm:py-7"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="font-cinzel text-lg leading-[1.5] text-black sm:text-xl">
                      {item.question}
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
                  <div className="max-w-2xl pb-2 pr-12 pt-5 font-sans text-base leading-[1.85] text-black/70">
                    {item.answer}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}