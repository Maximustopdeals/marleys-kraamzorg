export interface FaqItem {
  q: string;
  a: string;
}

export interface Werkgebied {
  slug: string;
  naam: string;
  gemeente: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  intro: string[];
  lokaalTitel: string;
  lokaal: string[];
  wijken?: { titel: string; intro: string; items: string[] };
  extraFaq?: FaqItem[];
}

export const werkgebieden: Werkgebied[] = [
  {
    slug: "rotterdam",
    naam: "Rotterdam",
    gemeente: "Rotterdam",
    metaTitle: "Kraamzorg aan huis in Rotterdam | Marley's Kraamzorg",
    metaDescription:
      "Persoonlijke kraamzorg aan huis in Rotterdam met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby. Meld je aan.",
    h1: "Kraamzorg aan huis in Rotterdam",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, in je eigen huis in Rotterdam.",
    intro: [
      "Ik ben Lisa, kraamverzorgende met 12 jaar ervaring en oprichter van Marley's Kraamzorg. Ik werk vanuit Rotterdam en begeleid gezinnen in de stad tijdens de eerste dagen na de bevalling.",
      "Bij mij krijg je geen wisselende gezichten, maar één vaste kraamverzorgende: van de kennismaking tot het einde van je kraamweek. Ik help bij de verzorging van je baby, houd aandacht voor jouw herstel en geef praktische begeleiding bij borst- of flesvoeding.",
    ],
    lokaalTitel: "Kraamzorg in jouw stadsdeel",
    lokaal: [
      "Rotterdam bestaat uit stadsdelen die sterk van elkaar verschillen, van appartementen in het centrum tot gezinswoningen aan de rand van de stad. Ik stem mijn begeleiding af op jullie woonsituatie en op wat jullie als gezin nodig hebben.",
      "Heb je thuis of in het ziekenhuis bevallen? Ook na een ziekenhuisbevalling kom ik bij je thuis om je te begeleiden.",
    ],
    wijken: {
      titel: "Stadsdelen in Rotterdam",
      intro: "Ik bied kraamzorg aan huis in Rotterdam, onder andere in:",
      items: [
        "Centrum",
        "Noord (o.a. Blijdorp, Oude Noorden en Agniesebuurt)",
        "Kralingen-Crooswijk",
        "Hillegersberg-Schiebroek",
        "Prins Alexander (o.a. Ommoord, Zevenkamp en Nesselande)",
        "Overschie",
        "Delfshaven",
        "Feijenoord",
        "IJsselmonde",
        "Charlois",
      ],
    },
    extraFaq: [
      {
        q: "In welke stadsdelen van Rotterdam bied je kraamzorg aan?",
        a: "Ik bied kraamzorg aan huis in Rotterdam. Op deze pagina vind je een overzicht van de stadsdelen. Woon je in een andere wijk of twijfel je? Neem gerust contact met me op, dan bespreken we de mogelijkheden.",
      },
    ],
  },
  {
    slug: "capelle-aan-den-ijssel",
    naam: "Capelle aan den IJssel",
    gemeente: "Capelle aan den IJssel",
    metaTitle: "Kraamzorg Capelle aan den IJssel | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Capelle aan den IJssel met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Meld je aan.",
    h1: "Kraamzorg in Capelle aan den IJssel",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Capelle aan den IJssel.",
    intro: [
      "Woon je in Capelle aan den IJssel en zoek je persoonlijke kraamzorg? Ik ben Lisa van Marley's Kraamzorg en ik kom tijdens je kraamweek bij je thuis om jou en je baby te begeleiden.",
      "Je hebt tijdens de hele kraamperiode dezelfde kraamverzorgende. Zo leer je mij al voor de bevalling kennen en kan ik mijn begeleiding afstemmen op jouw gezin, jouw herstel en de manier waarop je je baby wilt voeden.",
    ],
    lokaalTitel: "Kraamzorg vlak bij Rotterdam",
    lokaal: [
      "Capelle aan den IJssel ligt direct naast Rotterdam, aan de Hollandsche IJssel. Of je nu in een wijk als Schenkel, Oostgaarde of Capelle-West woont: in de kennismaking bespreken we jouw situatie en wensen, zodat de kraamweek aansluit op jullie gezin.",
    ],
    wijken: {
      titel: "Wijken in Capelle aan den IJssel",
      intro: "Ik bied kraamzorg aan huis in Capelle aan den IJssel, onder andere in:",
      items: ["Schenkel", "Capelle-West", "Oostgaarde", "Schollevaar", "Fascinatio"],
    },
  },
  {
    slug: "barendrecht",
    naam: "Barendrecht",
    gemeente: "Barendrecht",
    metaTitle: "Kraamzorg Barendrecht | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Barendrecht met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Vraag eenvoudig kraamzorg aan.",
    h1: "Kraamzorg in Barendrecht",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Barendrecht.",
    intro: [
      "Ben je zwanger en woon je in Barendrecht? Dan begeleid ik jou en je gezin graag tijdens de kraamweek. Ik ben Lisa, kraamverzorgende met 12 jaar ervaring en oprichter van Marley's Kraamzorg.",
      "Persoonlijke kraamzorg betekent bij mij: één vertrouwd gezicht, aandacht voor je baby én voor jouw herstel, en praktische uitleg waar je echt iets aan hebt. Ook je partner en eventuele andere kinderen betrek ik erbij.",
    ],
    lokaalTitel: "Kraamzorg ten zuiden van Rotterdam",
    lokaal: [
      "Barendrecht ligt direct ten zuiden van Rotterdam. Tijdens de kennismaking bespreken we je uitgerekende datum, je wensen en de praktische kant van de kraamweek bij jou thuis.",
    ],
    wijken: {
      titel: "Wijken in Barendrecht",
      intro: "Ik bied kraamzorg aan huis in Barendrecht, onder andere in:",
      items: ["Carnisselande", "Smitshoek", "Vrijenburg"],
    },
  },
  {
    slug: "nieuwerkerk-aan-den-ijssel",
    naam: "Nieuwerkerk aan den IJssel",
    gemeente: "Zuidplas",
    metaTitle: "Kraamzorg Nieuwerkerk aan den IJssel | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Nieuwerkerk aan den IJssel met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Meld je aan.",
    h1: "Kraamzorg in Nieuwerkerk aan den IJssel",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Nieuwerkerk aan den IJssel.",
    intro: [
      "Zoek je een vaste kraamverzorgende in Nieuwerkerk aan den IJssel? Ik ben Lisa van Marley's Kraamzorg. Ik kom bij je thuis om je te ondersteunen bij de verzorging van je baby, je herstel en de voeding.",
      "Omdat je dezelfde kraamverzorgende houdt, hoef je niet steeds opnieuw uit te leggen wat voor jullie belangrijk is. Dat geeft rust in een periode waarin er veel nieuw is.",
    ],
    lokaalTitel: "Kraamzorg in de gemeente Zuidplas",
    lokaal: [
      "Nieuwerkerk aan den IJssel ligt in de gemeente Zuidplas, naast Capelle aan den IJssel. Woon je in een van de omliggende dorpen, zoals Moordrecht of Zevenhuizen? Ook daar bied ik kraamzorg aan.",
    ],
  },
  {
    slug: "krimpen-aan-den-ijssel",
    naam: "Krimpen aan den IJssel",
    gemeente: "Krimpen aan den IJssel",
    metaTitle: "Kraamzorg Krimpen aan den IJssel | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Krimpen aan den IJssel met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Meld je aan.",
    h1: "Kraamzorg in Krimpen aan den IJssel",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Krimpen aan den IJssel.",
    intro: [
      "Verwacht je een baby en woon je in Krimpen aan den IJssel? Als persoonlijke kraamverzorgende begeleid ik jou en je gezin in de eerste dagen na de bevalling, bij jou thuis.",
      "Ik ben Lisa, oprichter van Marley's Kraamzorg. Je hebt bij mij één vast aanspreekpunt, van de kennismaking tot het einde van de kraamweek. Zo kan ik echt aansluiten op jouw gezin.",
    ],
    lokaalTitel: "Kraamzorg aan de Hollandsche IJssel",
    lokaal: [
      "Krimpen aan den IJssel ligt aan de Hollandsche IJssel. Tijdens een kennismaking, bij jou thuis of telefonisch, bespreken we je wensen, je uitgerekende datum en wat je nodig hebt tijdens de kraamweek.",
    ],
  },
  {
    slug: "gouda",
    naam: "Gouda",
    gemeente: "Gouda",
    metaTitle: "Kraamzorg Gouda | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Gouda met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Vraag eenvoudig kraamzorg aan.",
    h1: "Kraamzorg in Gouda",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Gouda.",
    intro: [
      "Woon je in Gouda en zoek je persoonlijke kraamzorg? Ik ben Lisa van Marley's Kraamzorg en ik begeleid je graag tijdens je kraamweek, in je eigen vertrouwde omgeving.",
      "Ik help bij de verzorging van je baby, let op jouw herstel na de bevalling en geef praktische uitleg bij borst- of flesvoeding. Dat doe ik als vaste kraamverzorgende, zodat je tijdens de hele kraamperiode met dezelfde persoon te maken hebt.",
    ],
    lokaalTitel: "Kraamzorg in en rond Gouda",
    lokaal: [
      "Gouda is een stad met een historische binnenstad en moderne woonwijken. Welk huis je ook hebt, ik stem mijn begeleiding af op jouw situatie en op wat jullie als gezin nodig hebben.",
    ],
    wijken: {
      titel: "Wijken in Gouda",
      intro: "Ik bied kraamzorg aan huis in Gouda, onder andere in:",
      items: [
        "Binnenstad",
        "Bloemendaal",
        "Goverwelle",
        "Korte Akkeren",
        "Oosterwei",
        "Plaswijck",
        "Westergouwe",
      ],
    },
  },
  {
    slug: "waddinxveen",
    naam: "Waddinxveen",
    gemeente: "Waddinxveen",
    metaTitle: "Kraamzorg Waddinxveen | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Waddinxveen met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Vraag eenvoudig kraamzorg aan.",
    h1: "Kraamzorg in Waddinxveen",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Waddinxveen.",
    intro: [
      "Zoek je kraamzorg in Waddinxveen? Bij Marley's Kraamzorg krijg je persoonlijke begeleiding van mij, Lisa. Ik kom tijdens je kraamweek bij je thuis om jou en je baby te ondersteunen.",
      "Je leert mij al voor de bevalling kennen, zodat je weet wie er voor je klaarstaat. Dat geeft vertrouwen en rust, en maakt het makkelijker om vragen te stellen.",
    ],
    lokaalTitel: "Kraamzorg dichtbij Gouda",
    lokaal: [
      "Waddinxveen ligt in de buurt van Gouda. Of je nu in het dorp zelf woont of in de omgeving: tijdens de kennismaking bespreken we je uitgerekende datum, je wensen en wat je van de kraamweek verwacht.",
    ],
  },
  {
    slug: "moordrecht",
    naam: "Moordrecht",
    gemeente: "Zuidplas",
    metaTitle: "Kraamzorg Moordrecht | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Moordrecht met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Vraag eenvoudig kraamzorg aan.",
    h1: "Kraamzorg in Moordrecht",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Moordrecht.",
    intro: [
      "Woon je in Moordrecht en verwacht je een baby? Ik ben Lisa en ik begeleid je graag als vaste kraamverzorgende tijdens je kraamweek, bij jou thuis.",
      "Ik ondersteun je bij de verzorging van je baby, je herstel en de voeding. Daarbij kijk ik naar wat jullie als gezin nodig hebben, en betrek ik ook je partner en eventuele andere kinderen.",
    ],
    lokaalTitel: "Kraamzorg in een dorp aan de Hollandsche IJssel",
    lokaal: [
      "Moordrecht ligt aan de Hollandsche IJssel, in de gemeente Zuidplas. Ook in Nieuwerkerk aan den IJssel en Zevenhuizen bied ik kraamzorg aan.",
    ],
  },
  {
    slug: "zevenhuizen",
    naam: "Zevenhuizen",
    gemeente: "Zuidplas",
    metaTitle: "Kraamzorg Zevenhuizen | Marley's Kraamzorg",
    metaDescription:
      "Kraamzorg in Zevenhuizen met één vaste kraamverzorgende. Lisa van Marley's Kraamzorg begeleidt jou en je baby thuis. Vraag eenvoudig kraamzorg aan.",
    h1: "Kraamzorg in Zevenhuizen",
    lead: "Persoonlijke kraamzorg met één vaste kraamverzorgende, bij je thuis in Zevenhuizen.",
    intro: [
      "Ben je op zoek naar persoonlijke kraamzorg in Zevenhuizen? Ik ben Lisa, oprichter van Marley's Kraamzorg. Je krijgt bij mij één vaste kraamverzorgende die tijdens je kraamweek bij je thuis komt.",
      "Samen bespreken we vooraf wat je nodig hebt en waar je behoefte aan hebt. Zo kan ik mijn begeleiding bij de baby, jouw herstel en de voeding afstemmen op jullie gezin.",
    ],
    lokaalTitel: "Kraamzorg in de gemeente Zuidplas",
    lokaal: [
      "Zevenhuizen ligt in de gemeente Zuidplas, net als Nieuwerkerk aan den IJssel en Moordrecht. Woon je in een van deze dorpen? Dan bied ik kraamzorg bij je thuis aan.",
    ],
  },
];

export function faqFor(w: Werkgebied): FaqItem[] {
  return [
    {
      q: `Biedt Marley's Kraamzorg kraamzorg in ${w.naam}?`,
      a: `Ja, ik bied persoonlijke kraamzorg aan huis in ${w.naam}. Je hebt tijdens de kraamperiode één vaste kraamverzorgende: Lisa.`,
    },
    {
      q: `Kan ik een kennismaking plannen als ik in ${w.naam} woon?`,
      a: `Ja. Via de contactpagina plan je een kennismaking. We bespreken je uitgerekende datum, je wensen en de mogelijkheden voor kraamzorg in ${w.naam}.`,
    },
    {
      q: `Wanneer meld ik me aan voor kraamzorg in ${w.naam}?`,
      a: "Je kunt je bij voorkeur vanaf de twaalfde week van je zwangerschap aanmelden. Zo is er voldoende tijd om kennis te maken en de beschikbaarheid te bespreken.",
    },
    {
      q: `Wordt kraamzorg in ${w.naam} vergoed?`,
      a: "Kraamzorg valt onder de basisverzekering en het eigen risico is niet van toepassing. Je betaalt wel een wettelijke eigen bijdrage per uur: € 5,70 in 2026 en € 6,00 in 2027. Een aanvullende verzekering kan deze bijdrage geheel of gedeeltelijk vergoeden. Controleer de voorwaarden van je eigen polis.",
    },
    ...(w.extraFaq ?? []),
  ];
}

export function getWerkgebied(slug: string): Werkgebied | undefined {
  return werkgebieden.find((w) => w.slug === slug);
}