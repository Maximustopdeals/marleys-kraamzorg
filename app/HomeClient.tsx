"use client";

import Link from "next/link";
import Image from "next/image";

const aanmeldenUrl =
  "https://marleyskraamzorg.mijngeboortezorg.nl/Aanvragen/kraamzorg?mode=frame";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-7 flex items-center gap-4">
      <span className="h-px w-10 bg-primary" aria-hidden="true" />
      <span className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-primary sm:text-xs">
        {children}
      </span>
    </div>
  );
}

function TextLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-4 border-b border-primary/40 pb-3 font-cinzel text-[11px] uppercase tracking-[0.13em] text-primary transition-colors duration-300 hover:border-berry-dark hover:text-berry-dark"
    >
      {children}
      <span
        className="text-lg transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      >
        →
      </span>
    </Link>
  );
}

function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-[1480px] px-6 pb-12 pt-24 sm:px-10 sm:pt-28 lg:px-12 lg:pb-16 lg:pt-28">
        <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10 xl:gap-14">
          <div className="relative z-10">
            <Eyebrow>Marley&apos;s Kraamzorg</Eyebrow>

            <h1 className="font-cinzel not-italic text-primary">
              <span className="block font-cinzel not-italic text-[clamp(2.35rem,5.1vw,4.15rem)] leading-[1.13] tracking-[-0.045em] lg:whitespace-nowrap">
                Kraamzorg Rotterdam
              </span>
            </h1>

            <p className="mt-5 max-w-2xl font-cinzel text-lg leading-relaxed tracking-[0.035em] text-black sm:text-xl lg:mt-7 lg:whitespace-nowrap lg:text-[1.35rem] xl:text-[1.5rem]">
              Eén vertrouwd gezicht tijdens jouw kraamweek.
            </p>

            <div className="my-9 flex items-center gap-4 lg:my-11">
              <span className="h-px w-16 bg-primary/45" />
              <span className="h-1.5 w-1.5 rotate-45 bg-primary" />
            </div>

            <p className="max-w-[570px] font-sans text-base leading-[1.9] text-berry-dark/75 sm:text-lg">
              Ik ben <strong className="font-semibold text-berry-dark">Lisa</strong>.
              Geen wisselende gezichten, maar vertrouwde zorg van dag één voor
              jou, je baby en je gezin. Zo ervaar je rust, continuïteit en
              deskundige begeleiding tijdens de eerste, bijzondere kraamweek.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <a
                href={aanmeldenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[54px] items-center justify-center bg-primary px-8 font-cinzel text-[11px] uppercase tracking-[0.14em] text-white transition-colors duration-300 hover:bg-primary-hover"
              >
                Meld je aan
              </a>

              <Link
                href="/contact/"
                className="inline-flex min-h-[54px] items-center justify-center border border-berry-dark/25 px-8 font-cinzel text-[11px] uppercase tracking-[0.12em] text-berry-dark transition-colors duration-300 hover:border-berry-dark hover:bg-berry-dark hover:text-white"
              >
                Plan een kennismaking
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-berry-dark/10 pt-6">
              <span className="font-cinzel text-[10px] uppercase tracking-[0.1em] text-berry-dark/65">
                KCKZ-gecertificeerd
              </span>
              <span className="h-1 w-1 rounded-full bg-primary/60" />
              <span className="font-cinzel text-[10px] uppercase tracking-[0.1em] text-berry-dark/65">
                24/7 bereikbaar
              </span>
              <span className="h-1 w-1 rounded-full bg-primary/60" />
              <span className="font-cinzel text-[10px] uppercase tracking-[0.1em] text-berry-dark/65">
                5.0 op Google
              </span>
            </div>
          </div>

          <div className="relative lg:pl-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#F8F5F5]">
              <Image
                src="/images/baby-portrait.webp"
                alt="Pasgeboren baby in een zachte, lichte omgeving"
                fill
                priority
                quality={90}
                sizes="(max-width: 1023px) 100vw, 46vw"
                className="object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between border-b border-berry-dark/15 pb-4">
              <span className="font-cinzel text-[10px] uppercase tracking-[0.16em] text-berry-dark/65">
                Met aandacht voor het allerkleinste
              </span>
              <span className="font-cinzel text-sm text-primary">
                01 / 04
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function PillarsSection() {
  return (
    <section className="bg-white pb-20 pt-14 sm:pb-24 sm:pt-16 lg:pb-32 lg:pt-20">
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-12">
        <div className="grid gap-8 border-t border-berry-dark/15 pt-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <Eyebrow>De kracht van persoonlijke zorg</Eyebrow>

            <h2 className="font-cinzel not-italic text-primary">
              <span className="block font-cinzel not-italic text-[clamp(2rem,4vw,3.45rem)] leading-[1.2] tracking-[-0.035em]">
                Persoonlijke kraamzorg.
              </span>
              <span className="mt-1 block font-cinzel not-italic text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.25] text-black">
                Met aandacht voor jouw gezin.
              </span>
            </h2>
          </div>

          <p className="max-w-xl border-l border-primary/45 py-1 pl-6 font-sans text-base leading-[1.9] text-black sm:text-lg">
            De eerste dagen met je baby zijn bijzonder. Juist dan is het
            waardevol om iemand naast je te hebben die je kent, naar je
            luistert en weet wat jouw gezin nodig heeft.
          </p>
        </div>

        <div className="mt-16 grid gap-12 border-y border-berry-dark/15 py-10 lg:mt-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-14">
          <article className="relative">
            <span className="font-cinzel text-6xl leading-none text-primary/35 sm:text-7xl">
              01
            </span>

            <div className="mt-8 max-w-xl">
              <h3 className="font-cinzel text-2xl leading-[1.3] text-primary sm:text-3xl">
                Eén vast vertrouwd gezicht
              </h3>

              <p className="mt-5 font-sans text-base leading-[1.9] text-berry-dark/70 sm:text-lg">
                Vanaf de eerste kennismaking tot het einde van de kraamweek
                weet je wie er voor je klaarstaat. Dat geeft vertrouwen,
                herkenning en rust op momenten waarop veel nieuw is.
              </p>

              <p className="mt-7 font-cinzel text-[10px] uppercase tracking-[0.16em] text-primary">
                Continuïteit en vertrouwen
              </p>
            </div>
          </article>

          <div className="grid gap-10 border-t border-berry-dark/15 pt-10 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <article className="grid grid-cols-[52px_1fr] gap-5">
              <span className="font-cinzel text-3xl text-primary/60">02</span>

              <div>
                <h3 className="font-cinzel text-xl leading-[1.35] text-primary sm:text-2xl">
                  Deskundige babyzorg
                </h3>
                <p className="mt-3 font-sans text-base leading-[1.85] text-berry-dark/70">
                  Professionele begeleiding bij de verzorging van je baby,
                  met kennis, ervaring en oog voor detail.
                </p>
              </div>
            </article>

            <article className="grid grid-cols-[52px_1fr] gap-5 border-t border-berry-dark/15 pt-8">
              <span className="font-cinzel text-3xl text-primary/60">03</span>

              <div>
                <h3 className="font-cinzel text-xl leading-[1.35] text-primary sm:text-2xl">
                  Zorg in je eigen omgeving
                </h3>
                <p className="mt-3 font-sans text-base leading-[1.85] text-berry-dark/70">
                  Je ontvangt persoonlijke ondersteuning in je eigen huis,
                  waar je samen met je baby kunt wennen aan het nieuwe ritme.
                </p>
              </div>
            </article>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl font-sans text-base leading-[1.85] text-berry-dark/70">
            Een fijne kraamweek begint met een vertrouwd gevoel. Ik vertel je
            graag wat ik voor jouw gezin kan betekenen.
          </p>

          <TextLink href="/contact/">Maak kennis met Lisa</TextLink>
        </div>
      </div>
    </section>
  );
}

function StepsSection() {
  const stappen = [
    {
      nr: "01",
      title: "Aanmelden",
      text: "Meld je eenvoudig online aan voor kraamzorg in Rotterdam. Ik neem daarna contact met je op om je wensen en beschikbaarheid te bespreken.",
      cta: {
        label: "Direct aanmelden",
        href: aanmeldenUrl,
        external: true,
      },
    },
    {
      nr: "02",
      title: "Kennismaken",
      text: "Tijdens het intakegesprek bij jou thuis of telefonisch bespreken we jouw wensen en verwachtingen. Zo leren we elkaar alvast kennen.",
      cta: null,
    },
    {
      nr: "03",
      title: "De kraamweek",
      text: "Vanaf de bevalling sta ik voor je klaar. Ik begeleid jou en je gezin tijdens de eerste dagen en help je op weg met je baby.",
      cta: {
        label: "Neem contact op",
        href: "/contact/",
        external: false,
      },
    },
  ];

  return (
    <section className="relative overflow-hidden bg-berry-dark py-20 text-white sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-20">
          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-10 bg-[#D4A5B5]" />
              <span className="font-cinzel text-[10px] uppercase tracking-[0.24em] text-[#E8C4D3] sm:text-xs">
                Van aanmelding tot kraamweek
              </span>
            </div>

            <h2 className="font-cinzel text-white">
              <span className="block text-[clamp(2.1rem,4.2vw,3.65rem)] leading-[1.2] tracking-[-0.035em]">
                Een zorgzame start.
              </span>
              <span className="mt-1 block text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.3] text-[#E8C4D3]">
                In drie overzichtelijke stappen.
              </span>
            </h2>
          </div>

          <p className="max-w-xl border-l border-[#D4A5B5]/50 py-1 pl-6 font-sans text-base leading-[1.9] text-white/75 sm:text-lg">
            Ik begeleid je persoonlijk vanaf het eerste contact tot de
            bijzondere dagen na de geboorte van je baby.
          </p>
        </div>

        <ol className="mt-16 grid border-t border-white/20 lg:mt-20 lg:grid-cols-3">
          {stappen.map((stap, index) => (
            <li
              key={stap.nr}
              className={`flex flex-col py-9 lg:min-h-[330px] lg:py-11 lg:pr-9 ${
                index !== 0
                  ? "border-t border-white/20 lg:border-l lg:border-t-0 lg:pl-9"
                  : ""
              }`}
            >
              <div className="mb-12 flex items-center justify-between">
                <span className="font-cinzel text-5xl text-[#D4A5B5]">
                  {stap.nr}
                </span>
                <span className="h-px w-14 bg-white/35" />
              </div>

              <div className="mt-auto">
                <h3 className="font-cinzel text-2xl text-white">
                  {stap.title}
                </h3>

                <p className="mt-4 max-w-sm font-sans text-base leading-[1.85] text-white/70">
                  {stap.text}
                </p>

                {stap.cta && (
                  <a
                    href={stap.cta.href}
                    {...(stap.cta.external
                      ? {
                          target: "_blank",
                          rel: "noopener noreferrer",
                        }
                      : {})}
                    className="mt-7 inline-flex items-center gap-3 border-b border-[#D4A5B5]/60 pb-2 font-cinzel text-[10px] uppercase tracking-[0.14em] text-[#E8C4D3] transition-colors hover:border-white hover:text-white"
                  >
                    {stap.cta.label}
                    <span aria-hidden="true">→</span>
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function WhatIsSection() {
  const kenmerken = [
    {
      nr: "01",
      title: "Een vast en vertrouwd gezicht",
      text: "Eén kraamverzorgende die jou en je baby leert kennen en gedurende de kraamweek voor je klaarstaat.",
    },
    {
      nr: "02",
      title: "Deskundige begeleiding",
      text: "Ondersteuning bij de verzorging van je baby, borstvoeding en het herstel van de moeder.",
    },
    {
      nr: "03",
      title: "Persoonlijke zorg aan huis",
      text: "Aandacht en begeleiding in je eigen vertrouwde omgeving, afgestemd op jouw gezin.",
    },
  ];

  return (
    <section className="bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-[1480px] px-6 sm:px-10 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <Eyebrow>Goede zorg maakt het verschil</Eyebrow>

            <h2 className="font-cinzel text-primary">
              <span className="block text-[clamp(2rem,3.7vw,3.2rem)] leading-[1.2] tracking-[-0.035em]">
                Zorg in de
              </span>
              <span className="mt-1 block text-[clamp(2rem,3.7vw,3.2rem)] leading-[1.2] tracking-[-0.035em]">
                eerste kraamweek.
              </span>
            </h2>

            <div className="mt-9 border-l border-primary/50 py-1 pl-6">
              <p className="font-cinzel text-base leading-[1.7] text-black sm:text-lg">
                Meer dan praktische hulp. Een goede start voor jou en je baby.
              </p>
            </div>
          </div>

          <div className="lg:pt-10">
            <p className="font-sans text-lg leading-[1.95] text-berry-dark/80">
              Kraamzorg is professionele ondersteuning voor jou en je
              pasgeboren baby na de bevalling. Ik help bij de verzorging van
              je baby, zoals verschonen, voeden en in bad doen. Ook houd ik
              de gezondheid van moeder en baby in de gaten.
            </p>

            <p className="mt-6 font-sans text-lg leading-[1.95] text-berry-dark/80">
              Daarnaast geef ik deskundig advies over borstvoeding, het
              herstel van de moeder en de dagelijkse verzorging van je baby.
              Zo krijg je de ondersteuning die je nodig hebt om met vertrouwen
              aan deze nieuwe periode te beginnen.
            </p>

            <div className="mt-9">
              <TextLink href="/kraamzorg/">Meer over kraamzorg</TextLink>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-berry-dark/15 pt-9 sm:mt-28 lg:mt-32">
          <div className="mb-9 grid gap-4 lg:grid-cols-[60px_0.9fr_1.1fr] lg:items-start lg:gap-8">
            <div className="lg:col-span-2">
              <Eyebrow>Wat je van mij mag verwachten</Eyebrow>

              <h3 className="font-cinzel text-2xl text-primary sm:text-3xl">
                Zorg met aandacht.
              </h3>
            </div>

            <p className="max-w-md font-sans text-sm leading-[1.85] text-black lg:col-start-3">
              Persoonlijke begeleiding die aansluit op jouw gezin en de
              bijzondere eerste dagen samen.
            </p>
          </div>

          <div className="border-t border-berry-dark/15">
            {kenmerken.map((kenmerk) => (
              <article
                key={kenmerk.nr}
                className="grid gap-3 border-b border-berry-dark/15 py-7 sm:grid-cols-[60px_0.9fr_1.1fr] sm:items-start sm:gap-8 sm:py-9"
              >
                <span className="font-cinzel text-xl text-primary">
                  {kenmerk.nr}
                </span>

                <h4 className="font-cinzel text-lg leading-[1.4] text-primary sm:text-xl">
                  {kenmerk.title}
                </h4>

                <p className="max-w-lg font-sans text-base leading-[1.85] text-berry-dark/70">
                  {kenmerk.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function HomeClient() {
  return (
    <>
      <HomeHero />
      <PillarsSection />
      <StepsSection />
      <WhatIsSection />
    </>
  );
}
