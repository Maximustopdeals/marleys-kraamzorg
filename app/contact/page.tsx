import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact opnemen | Marley's Kraamzorg Rotterdam",
  description:
    "Vragen over kraamzorg in Rotterdam en omgeving? Neem contact op met Lisa van Marley's Kraamzorg voor persoonlijk advies en informatie over de mogelijkheden.",

  robots: {
    index: true,
    follow: true,
    "max-snippet": -1,
    "max-image-preview": "large",
  },

  alternates: {
    canonical: "https://www.marleyskraamzorg.nl/contact/",
  },

  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: "https://www.marleyskraamzorg.nl/contact/",
    siteName: "Marley's Kraamzorg",
    title: "Contact opnemen | Marley's Kraamzorg",
    description:
      "Neem persoonlijk contact op met Lisa van Marley's Kraamzorg. Stel je vragen over kraamzorg in Rotterdam en omgeving.",
    images: [
      {
        url: "https://www.marleyskraamzorg.nl/images/hero-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Contact opnemen met Marley's Kraamzorg",
      },
    ],
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
