"use client";

import Link from "next/link";
import Image from "next/image";

const carePrinciples = [
  {
    number: "01",
    title: "Eén vast gezicht in de kraamweek",
    text: "Tijdens de hele kraamperiode ben ik jouw vaste kraamverzorgende en aanspreekpunt. Zo ontstaat er ruimte om elkaar te leren kennen en kan ik mijn begeleiding goed laten aansluiten op jouw gezin.",
  },
  {
    number: "02",
    title: "Deskundige kraamzorg thuis",
    text: "Met 12 jaar ervaring in de kraamzorg ondersteun ik je bij de verzorging van je baby, het herstel na de bevalling en de borst- of flesvoeding. Ik geef uitleg en praktische adviezen die passen bij jullie situatie.",
  },
  {
    number: "03",
    title: "Aandacht voor het hele gezin",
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

export default function OverMijClient() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#FDF9F4] pb-20 pt-32 sm:pb-24 lg:pb-32 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-48 top-0 h-[560px] w-[560px] rounded-full bg-blush/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-0 h-[480px] w-[480px] rounded-full bg-primary/5 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr,0.95fr] lg:gap-20">
            <div className="order-2 max-w-2xl lg:order-1">
              <div className="mb-8 flex items-center justify-center gap-3 lg:justify-start">
                <span className="h-px w-9 bg-primary/50" />
                <span className="text-xs text-primary" aria-hidden="true">
                  ✦
                </span>
                <span className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-primary">
                  Kraamzorg in Rotterdam
                </span>
              </div>

              <h1 className="font-cinzel text-4xl leading-[1.18] text-primary sm:text-5xl lg:text-[3.75rem]">
                Persoonlijke kraamzorg, met één vertrouwd gezicht.
              </h1>

              <p className="mt-5 font-cinzel text-xl leading-relaxed text-black sm:text-2xl">
                Aangenaam, ik ben Lisa.
              </p>

              <p className="mt-1 font-sans text-base font-normal leading-relaxed text-black/70 sm:text-lg">
                Het gezicht achter Marley&apos;s Kraamzorg
              </p>

              <p className="mx-auto mt-7 max-w-xl text-center font-sans text-lg leading-relaxed text-black sm:text-xl lg:mx-0 lg:text-left">
                Persoonlijke aandacht en deskundige zorg voor jou en je baby.
                Met één vertrouwd gezicht tijdens de bijzondere eerste dagen
                samen.
              </p>

              <div className="mt-10 flex flex-col items-center gap-5 sm:flex-row lg:justify-start">
                <Link
                  href="/contact/"
                  className="inline-flex min-h-14 items-center justify-center whitespace-nowrap rounded-full bg-primary px-8 font-cinzel text-xs uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-primary-hover sm:px-9"
                >
                  Plan een kennismaking
                </Link>
                <span className="font-sans text-sm text-black/60">
                  Kraamzorg in Rotterdam en omgeving
                </span>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative mx-auto max-w-[470px] lg:mr-0 lg:ml-auto">
                <div
                  aria-hidden="true"
                  className="absolute -bottom-5 -right-5 h-[78%] w-[78%] border border-primary/25"
                />

                <div className="relative aspect-[4/4.7] overflow-hidden rounded-t-[48%] rounded-b-[1.5rem] bg-[#FDF9F4]">
                  <Image
                    src="/images/lisa.jpg"
                    alt="Lisa, oprichter en kraamverzorgende bij Marley's Kraamzorg"
                    width={1145}
                    height={1374}
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 90vw, 42vw"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="relative mt-8 flex translate-x-3 items-center justify-center gap-5 sm:translate-x-4">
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

      {/* SECTIE 1: OVER LISA */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.85fr,1.15fr] lg:gap-24">
            <div className="relative">
              <div className="lg:sticky lg:top-32">
                <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
                  ✦ Over mij, kraamverzorgende in Rotterdam
                </p>

                <h2 className="max-w-lg font-cinzel text-3xl leading-[1.25] text-primary sm:text-4xl lg:text-5xl">
                  Het verhaal achter
                  <span className="mt-2 block font-cinzel font-normal not-italic text-black">
                    Marley&apos;s Kraamzorg in Rotterdam
                  </span>
                </h2>

                <div className="mt-8 h-px w-20 bg-primary/50" />

                <p className="mt-6 max-w-sm font-sans text-base leading-relaxed text-black/70">
                  Achter iedere kraamweek zit een eigen verhaal. Ik vind het
                  bijzonder dat ik daar als kraamverzorgende deel van mag
                  uitmaken.
                </p>
              </div>
            </div>

            <div className="max-w-3xl">
              <div className="space-y-6 font-sans text-lg leading-[1.85] text-black/80">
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

                <div className="my-12 border-l-2 border-primary/50 py-3 pl-7 sm:pl-9">
                  <p className="font-cinzel text-xl leading-relaxed text-primary sm:text-2xl">
                    &ldquo;Goede kraamzorg begint voor mij met aandacht,
                    vertrouwen en het gevoel dat je jezelf kunt zijn.&rdquo;
                  </p>
                </div>

                <p>
                  In mijn werk combineer ik deskundigheid met een persoonlijke
                  benadering. Ik houd van een open sfeer, duidelijke
                  communicatie en een beetje spontaniteit. Je mag aangeven
                  waar je behoefte aan hebt en welke vragen er spelen. Samen
                  kijken we hoe ik jullie tijdens de kraamweek zo goed mogelijk
                  kan ondersteunen.
                </p>
              </div>

              <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-primary/15 pt-8">
                <div>
                  <span className="block font-sans text-sm not-italic text-black/55">
                    Hartelijke groet,
                  </span>
                  <span className="mt-1 block font-cinzel text-2xl uppercase tracking-wide text-primary">
                    Lisa
                  </span>
                </div>

                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-3 font-cinzel text-xs uppercase tracking-[0.15em] text-primary transition-colors hover:text-primary-hover"
                >
                  Maak persoonlijk kennis met je kraamverzorgende
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTIE 2: WAT JE MAG VERWACHTEN */}
      <section className="border-y border-primary/15 bg-[#FDF9F4] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-16 grid gap-8 lg:grid-cols-[1fr,0.8fr] lg:items-end lg:gap-20">
            <div>
              <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
                Wat je van mij mag verwachten
              </p>

              <h2 className="max-w-2xl font-cinzel text-3xl leading-[1.25] text-primary sm:text-4xl lg:text-5xl">
                Persoonlijke kraamzorg in Rotterdam,
                <span className="mt-2 block font-cinzel font-normal not-italic text-black">
                  afgestemd op jouw gezin.
                </span>
              </h2>
            </div>

            <p className="max-w-xl font-sans text-lg leading-relaxed text-black">
              Een fijne kraamweek ziet er voor ieder gezin anders uit. Mijn
              kraamzorg sluit daarom aan op jullie situatie, met aandacht voor
              zowel de baby als de ouders.
            </p>
          </div>

          <div className="border-t border-primary/20">
            {carePrinciples.map((item) => (
              <div
                key={item.number}
                className="grid gap-4 border-b border-primary/20 py-8 sm:py-10 lg:grid-cols-[90px,0.8fr,1.2fr] lg:items-start lg:gap-10"
              >
                <span className="font-cinzel text-xl text-primary/55">
                  {item.number}
                </span>

                <h3 className="font-cinzel text-xl leading-snug text-primary sm:text-2xl">
                  {item.title}
                </h3>

                <p className="max-w-2xl font-sans text-base leading-relaxed text-black/75">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
            <Link
              href="/kraamzorg/"
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-8 font-cinzel text-xs uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-primary-hover"
            >
              Bekijk mijn kraamzorg
            </Link>

            <Link
              href="/contact/"
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-primary/40 px-8 font-cinzel text-xs uppercase tracking-[0.15em] text-primary transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-white"
            >
              Plan een kennismaking
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MARLEY'S KRAAMZORG FAMILIE */}
      <section className="relative overflow-hidden bg-[#4A1A3D] py-24 text-white sm:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full border border-white/10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-20 h-[360px] w-[360px] rounded-full border border-white/10"
        />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 md:px-10 lg:grid-cols-[0.8fr,1.2fr] lg:items-center lg:gap-24">
          <div>
            <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-[#F5C8D8]">
              Meer dan een kraamweek
            </p>

            <h2 className="font-cinzel text-3xl leading-[1.25] text-white sm:text-4xl lg:text-5xl">
              Marley&apos;s Kraamzorg
              <span className="mt-2 block font-cinzel font-normal not-italic text-white">
                Familie
              </span>
            </h2>

            <div className="mt-8 h-px w-20 bg-[#F5C8D8]/70" />
          </div>

          <div className="max-w-2xl">
            <p className="font-sans text-lg leading-relaxed text-white/90">
              Wanneer je kiest voor Marley&apos;s Kraamzorg, hoop ik dat je je
              welkom en vertrouwd voelt. Voor mij draait kraamzorg om meer dan
              de praktische ondersteuning tijdens de eerste dagen. Het gaat
              ook om betrokkenheid, aandacht en een band waarin ruimte is om
              jezelf te zijn.
            </p>

            <p className="mt-6 font-sans text-lg leading-relaxed text-white/90">
              Daarom noem ik het graag de Marley&apos;s Kraamzorg Familie. Ook
              wanneer de kraamweek voorbij is, kijk ik met warmte terug op de
              gezinnen die ik heb mogen begeleiden.
            </p>

            <Link
              href="/contact/"
              className="mt-10 inline-flex min-h-14 items-center justify-center rounded-full border border-white/60 px-9 font-cinzel text-xs uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#4A1A3D]"
            >
              Ik maak graag kennis
            </Link>
          </div>
        </div>
      </section>

      {/* PRAKTISCHE BEGELEIDING */}
      <section className="bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr] lg:gap-24">
            <div>
              <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
                Wat kraamzorg thuis inhoudt
              </p>

              <h2 className="max-w-lg font-cinzel text-3xl leading-[1.25] text-primary sm:text-4xl lg:text-5xl">
                Kraamzorg in Rotterdam,
                <span className="mt-2 block font-cinzel font-normal not-italic text-black">
                  aandacht voor jou, je baby en je gezin.
                </span>
              </h2>

              <p className="mt-7 max-w-md font-sans text-lg leading-relaxed text-black">
                Tijdens de kraamweek komt er veel op je af. Als kraamverzorgende bied ik praktische hulp en begeleiding bij je thuis, zodat je rustig kunt wennen aan je nieuwe situatie.
              </p>
            </div>

            <div className="border-t border-primary/15">
              {practicalSupport.map((item) => (
                <div
                  key={item.number}
                  className="grid gap-4 border-b border-primary/15 py-8 sm:grid-cols-[65px,1fr] sm:gap-6"
                >
                  <span className="font-cinzel text-lg text-primary/55">
                    {item.number}
                  </span>

                  <div>
                    <h3 className="font-cinzel text-xl text-primary sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-black/75">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="veelgestelde-vragen"
        className="border-y border-primary/15 bg-[#FDF9F4] py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="mb-5 font-cinzel text-xs uppercase tracking-[0.22em] text-primary">
              Goed om te weten
            </p>

            <h2 className="font-cinzel text-3xl leading-[1.25] text-primary sm:text-4xl lg:text-5xl">
              Veelgestelde vragen
              <span className="mt-2 block font-cinzel font-normal not-italic text-black">
                over kraamzorg in Rotterdam
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl font-sans text-base leading-relaxed text-black/75 sm:text-lg">
              Misschien wil je eerst iets weten over mij of mijn manier van
              werken. Hieronder vind je antwoord op de meestgestelde vragen
              over kraamzorg in Rotterdam.
            </p>
          </div>

          <div className="mx-auto max-w-4xl border-t border-primary/20">
            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                1. Wanneer moet ik kraamzorg in Rotterdam aanvragen?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Ik adviseer je om je vanaf de twaalfde week van je zwangerschap
                aan te melden. Zo kunnen we op tijd kennismaken en bespreken
                of ik beschikbaar ben rond je uitgerekende datum. Je kunt je
                aanmelden via het{" "}
                <Link
                  href="/contact/"
                  className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-hover"
                >
                  contactformulier
                </Link>
                . Je mag me natuurlijk ook bellen of e-mailen.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                2. Wat kost kraamzorg en wat wordt vergoed?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Kraamzorg valt onder de basisverzekering. Voor kraamzorg thuis
                betaal je wel een wettelijke eigen bijdrage.{" "}
                {currentYear === 2026 ? (
                  <>
                    In 2026 bedraagt de wettelijke eigen bijdrage € 5,70 per
                    uur. Vanaf 1 januari 2027 bedraagt deze € 6,00 per uur.
                  </>
                ) : currentYear === 2027 ? (
                  <>
                    In 2027 bedraagt de wettelijke eigen bijdrage € 6,00 per
                    uur.
                  </>
                ) : (
                  <>
                    De wettelijke eigen bijdrage kan jaarlijks wijzigen.
                    Controleer daarom het actuele bedrag bij je
                    zorgverzekeraar of op de website van de overheid.
                  </>
                )}{" "}
                Afhankelijk van je aanvullende verzekering kun je deze eigen
                bijdrage geheel of gedeeltelijk vergoed krijgen. De vergoeding
                hangt af van je polis en de voorwaarden van je zorgverzekeraar.
                Controleer daarom altijd je eigen verzekeringsvoorwaarden.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                3. Hoeveel uur kraamzorg krijg ik?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Je hebt volgens de wettelijke regeling recht op minimaal 24 en
                maximaal 80 uur kraamzorg. Ongeveer twee maanden voor je
                bevalling vindt meestal een intakegesprek plaats. Dan brengen
                we je situatie en zorgbehoefte in kaart en maken we een
                inschatting van het aantal uren. Na de bevalling wordt samen
                met de verloskundige bepaald hoeveel kraamzorg daadwerkelijk
                nodig is.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                4. Wat maakt jouw kraamzorg anders?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Je krijgt bij mij één vertrouwd gezicht tijdens de
                kraamperiode. Je hoeft dus niet steeds opnieuw kennis te maken
                met verschillende zorgverleners. Zo ontstaat er ruimte om
                elkaar te leren kennen en vertrouwen op te bouwen. Ik stem
                mijn begeleiding af op wat jij, je baby en je gezin nodig
                hebben.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                5. Ben je 24/7 bereikbaar?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Tijdens de kraamperiode vind ik het belangrijk dat je weet
                waar je terechtkunt met dringende vragen. Tijdens onze
                kennismaking vertel ik je hoe en wanneer je mij kunt bereiken.
                Zo weet je vooraf wat je van mijn bereikbaarheid mag
                verwachten.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                6. Met welke verloskundigen werk je samen?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Ik werk samen met verschillende verloskundigenpraktijken in
                de regio, waaronder Verloskundigen Zuidplas, IVE
                Verloskundigen en VIVE Verloskundigen. Een goede afstemming
                tussen de betrokken zorgverleners vind ik belangrijk voor
                een prettige kraamperiode.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                7. In welke wijken en plaatsen werk je?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Ik bied persoonlijke kraamzorg in Rotterdam en verschillende
                plaatsen in de omgeving. Op de pagina{" "}
                <Link
                  href="/werkgebied/"
                  className="font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-hover"
                >
                  mijn werkgebied
                </Link>{" "}
                vind je een overzicht van de plaatsen waar ik werkzaam ben.
                Staat jouw woonplaats er niet bij? Neem gerust contact met me
                op om de mogelijkheden te bespreken.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                8. Hoe lang werk je al als kraamverzorgende?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                Ik werk inmiddels 12 jaar met veel liefde als
                kraamverzorgende. Iedere kraamweek verloopt anders en ieder
                gezin heeft eigen wensen en behoeften. Door goed te luisteren
                en mijn ervaring in te zetten, stem ik mijn begeleiding af op
                wat bij jullie past.
              </p>
            </article>

            <article className="border-b border-primary/20 py-8 sm:py-9">
              <h3 className="font-cinzel text-xl leading-snug text-black sm:text-2xl">
                9. Waarom heet het Marley&apos;s Kraamzorg?
              </h3>
              <p className="mt-4 font-sans text-base leading-[1.8] text-black/75">
                De naam Marley&apos;s Kraamzorg komt van mijn dochtertje
                Marley. Haar naam heeft voor mij een heel persoonlijke
                betekenis. De liefde en verbondenheid die daarbij horen,
                zijn waarden die ik ook in mijn werk belangrijk vind.
              </p>
            </article>
          </div>

          <div className="mx-auto mt-16 max-w-2xl text-center">
            <h3 className="font-cinzel text-xl text-black sm:text-2xl">
              Staat jouw vraag er niet bij?
            </h3>

            <p className="mt-4 font-sans text-base leading-relaxed text-black/70">
              Ik help je graag verder. Neem gerust persoonlijk contact met
              me op. Ik bespreek graag wat ik voor jou en je gezin kan
              betekenen.
            </p>

            <Link
              href="/contact/"
              className="mt-7 inline-flex min-h-14 items-center justify-center rounded-full bg-primary px-8 font-cinzel text-xs uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:bg-primary-hover"
            >
              Stel je vraag
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
