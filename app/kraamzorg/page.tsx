import type { Metadata } from "next";
import KraamzorgClient from "./KraamzorgClient";

export const metadata: Metadata = {
  title: "Persoonlijke kraamzorg aanvragen | Marley's Kraamzorg",
  description:
    "Persoonlijke kraamzorg thuis met één vaste kraamverzorgende. Lees wat je kunt verwachten en vraag eenvoudig kraamzorg aan.",

  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },

  alternates: {
    canonical: "https://www.marleyskraamzorg.nl/kraamzorg/",
  },

  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://www.marleyskraamzorg.nl/kraamzorg/",
    siteName: "Marley's Kraamzorg",
    title: "Persoonlijke kraamzorg aanvragen | Marley's Kraamzorg",
    description:
      "Persoonlijke kraamzorg thuis met één vaste kraamverzorgende. Lees wat je kunt verwachten en vraag eenvoudig kraamzorg aan.",
    images: [
      {
        url: "https://www.marleyskraamzorg.nl/images/afbeelding-pasgeboren-baby.webp",
        width: 1200,
        height: 630,
        alt: "Pasgeboren baby tijdens de eerste dagen van de kraamperiode",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Persoonlijke kraamzorg aanvragen | Marley's Kraamzorg",
    description:
      "Persoonlijke kraamzorg thuis met één vaste kraamverzorgende. Lees wat je kunt verwachten en vraag eenvoudig kraamzorg aan.",
    images: [
      "https://www.marleyskraamzorg.nl/images/afbeelding-pasgeboren-baby.webp",
    ],
  },
};

export default function KraamzorgPage() {
  return <KraamzorgClient />;
}
