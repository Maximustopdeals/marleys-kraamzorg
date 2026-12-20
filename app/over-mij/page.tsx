import type { Metadata } from "next";
import OverMijClient from "./OverMijClient";

export const metadata: Metadata = {
  title: "Over Lisa | Kraamzorg Rotterdam",

  description:
    "Maak kennis met Lisa, oprichter van Marley’s Kraamzorg. Lees haar persoonlijke verhaal en ontdek haar visie op kleinschalige, persoonlijke kraamzorg in Rotterdam.",

  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },

  alternates: {
    canonical: "https://www.marleyskraamzorg.nl/over-mij/",
  },

  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://www.marleyskraamzorg.nl/over-mij/",
    siteName: "Marley's Kraamzorg",
    title: "Over Lisa | Marley’s Kraamzorg Rotterdam",
    description:
      "Leer Lisa kennen, het gezicht achter Marley’s Kraamzorg. Ontdek haar persoonlijke verhaal, 12 jaar ervaring en visie op kraamzorg met één vertrouwd gezicht.",
    images: [
      {
        url: "https://www.marleyskraamzorg.nl/images/lisa.jpg",
        width: 800,
        height: 1067,
        alt: "Lisa, oprichter en kraamverzorgende bij Marley’s Kraamzorg",
      },
    ],
  },
};

export default function OverMijPage() {
  return <OverMijClient />;
}
