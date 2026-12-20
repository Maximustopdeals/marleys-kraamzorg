"use client";

import { useState, type FormEvent } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

export default function ContactClient() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const clearError = (field: string) => {
    setErrors((previous) => {
      if (!previous[field]) return previous;

      const next = { ...previous };
      delete next[field];
      return next;
    });

    if (status === "error") {
      setStatus("idle");
      setStatusMessage("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (status === "loading") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const newErrors: Record<string, string> = {};

    const requiredFields = [
      { name: "name", label: "Naam" },
      { name: "email", label: "E-mailadres" },
      { name: "phone", label: "Telefoonnummer" },
      { name: "postcode", label: "Postcode en woonplaats" },
      { name: "bevalling", label: "Bevalling" },
      { name: "dueDate", label: "Uitgerekende datum" },
      { name: "gevonden", label: "Hoe je mij hebt gevonden" },
    ];

    requiredFields.forEach((field) => {
      const value = formData.get(field.name);

      if (typeof value !== "string" || !value.trim()) {
        newErrors[field.name] = `${field.label} is verplicht.`;
      }
    });

    const email = String(formData.get("email") ?? "").trim();

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Vul een geldig e-mailadres in.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setStatus("idle");
      setStatusMessage("");

      const firstInvalidField = Object.keys(newErrors)[0];
      const invalidElement = form.elements.namedItem(firstInvalidField);

      if (invalidElement instanceof HTMLElement) {
        invalidElement.focus();
      }

      return;
    }

    setErrors({});
    setStatus("loading");
    setStatusMessage("");

    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email,
      phone: String(formData.get("phone") ?? "").trim(),
      postcode: String(formData.get("postcode") ?? "").trim(),
      bevalling: String(formData.get("bevalling") ?? "").trim(),
      dueDate: String(formData.get("dueDate") ?? "").trim(),
      verloskundige: String(formData.get("verloskundige") ?? "").trim(),
      verzekeraar: String(formData.get("verzekeraar") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      gevonden: String(formData.get("gevonden") ?? "").trim(),
      _gotcha: String(formData.get("_gotcha") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result: {
        success?: boolean;
        message?: string;
      } = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Het bericht kon niet worden verzonden. Probeer het opnieuw.",
        );
      }

      setStatus("success");
      setStatusMessage(
        "Bedankt voor je bericht! Ik heb je aanvraag ontvangen en neem contact met je op.",
      );

      form.reset();

      window.scrollTo({
        top: form.getBoundingClientRect().top + window.scrollY - 120,
        behavior: "smooth",
      });
    } catch (error) {
      setStatus("error");

      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Er is iets misgegaan. Probeer het later opnieuw of neem rechtstreeks contact met mij op.",
      );
    }
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl border bg-white px-5 py-4 font-sans text-sm text-[#4A1A3D] placeholder:text-[#4A1A3D]/35 outline-none transition-all duration-200 focus:ring-4 ${
      errors[field]
        ? "border-red-500 bg-red-50/50 focus:border-red-500 focus:ring-red-500/10"
        : "border-[#4A1A3D]/15 focus:border-[#9A1E61] focus:ring-[#9A1E61]/10"
    }`;

  const selectClass = (field: string) =>
    `w-full cursor-pointer appearance-none rounded-xl border bg-white px-5 py-4 pr-12 font-sans text-sm text-[#4A1A3D] outline-none transition-all duration-200 focus:ring-4 ${
      errors[field]
        ? "border-red-500 bg-red-50/50 focus:border-red-500 focus:ring-red-500/10"
        : "border-[#4A1A3D]/15 focus:border-[#9A1E61] focus:ring-[#9A1E61]/10"
    }`;

  const labelClass =
    "mb-2.5 block font-cinzel text-[11px] font-semibold uppercase tracking-[0.13em] text-[#9A1E61]";

  const errorClass = "mt-2 font-sans text-xs text-red-600";

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#FDF9F4] pb-20 pt-32 sm:pb-24 lg:pb-32 lg:pt-40">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-20 h-[480px] w-[480px] rounded-full bg-[#9A1E61]/[0.045] blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 left-0 h-[500px] w-[500px] rounded-full bg-[#4A1A3D]/[0.04] blur-3xl"
        />

        <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <div className="relative">
              <div className="mb-9 flex items-center gap-4">
                <span className="h-px w-10 bg-[#9A1E61]/50" />
                <span className="font-cinzel text-[11px] uppercase tracking-[0.28em] text-[#9A1E61]">
                  Persoonlijk contact
                </span>
              </div>

              <h1 className="font-cinzel text-4xl leading-[1.2] text-[#9A1E61] sm:text-5xl lg:text-[4.2rem]">
                Ik hoor graag
                <span className="mt-2 block font-light italic text-[#4A1A3D]">
                  van je.
                </span>
              </h1>

              <p className="mt-8 max-w-xl font-sans text-base leading-[1.9] text-[#4A1A3D]/75 sm:text-lg">
                Heb je vragen over kraamzorg, wil je weten wat ik voor jouw
                gezin kan betekenen of wil je kennismaken? Je bent van harte
                welkom om contact met mij op te nemen.
              </p>

              <div className="mt-10 flex items-center gap-4">
                <span className="h-px w-12 bg-[#9A1E61]/40" />
                <p className="font-cinzel text-xs uppercase tracking-[0.16em] text-[#4A1A3D]/65">
                  Marley&apos;s Kraamzorg
                </p>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 right-0 hidden select-none font-cinzel text-[240px] font-normal leading-none text-[#9A1E61]/[0.035] lg:block"
              >
                M
              </div>
            </div>

            {/* CONTACTGEGEVENS */}
            <div className="relative lg:pl-6">
              <div className="border-l border-[#9A1E61]/20 pl-7 sm:pl-10">
                <p className="mb-8 font-cinzel text-[11px] uppercase tracking-[0.2em] text-[#9A1E61]">
                  Je kunt mij bereiken via
                </p>

                <div className="space-y-9">
                  <a
                    href="mailto:info@marleyskraamzorg.nl"
                    className="group flex items-start gap-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#9A1E61]/10 text-[#9A1E61] transition-colors duration-300 group-hover:bg-[#9A1E61] group-hover:text-white">
                      <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                    </div>

                    <div className="min-w-0 pt-0.5">
                      <p className="mb-1 font-cinzel text-[11px] uppercase tracking-[0.14em] text-[#4A1A3D]/55">
                        E-mail
                      </p>
                      <span className="break-all font-sans text-base font-semibold text-[#4A1A3D] transition-colors group-hover:text-[#9A1E61] sm:text-lg">
                        info@marleyskraamzorg.nl
                      </span>
                      <p className="mt-1 font-sans text-xs text-[#4A1A3D]/55">
                        Stuur mij gerust je vraag.
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:0645041484"
                    className="group flex items-start gap-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#9A1E61]/10 text-[#9A1E61] transition-colors duration-300 group-hover:bg-[#9A1E61] group-hover:text-white">
                      <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.2 18.9a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.72 12.1 12.1 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.1 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.1 12.1 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                      </svg>
                    </div>

                    <div className="pt-0.5">
                      <p className="mb-1 font-cinzel text-[11px] uppercase tracking-[0.14em] text-[#4A1A3D]/55">
                        Telefoon
                      </p>
                      <span className="font-sans text-lg font-semibold text-[#4A1A3D] transition-colors group-hover:text-[#9A1E61]">
                        06-45041484
                      </span>
                      <p className="mt-1 font-sans text-xs text-[#4A1A3D]/55">
                        Bel mij voor persoonlijk contact.
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/31645041484"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-5"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#9A1E61]/10 text-[#9A1E61] transition-colors duration-300 group-hover:bg-[#9A1E61] group-hover:text-white">
                      <svg
                        width="21"
                        height="21"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5z" />
                      </svg>
                    </div>

                    <div className="pt-0.5">
                      <p className="mb-1 font-cinzel text-[11px] uppercase tracking-[0.14em] text-[#4A1A3D]/55">
                        WhatsApp
                      </p>
                      <span className="font-sans text-lg font-semibold text-[#4A1A3D] transition-colors group-hover:text-[#9A1E61]">
                        06-45041484
                      </span>
                      <p className="mt-1 font-sans text-xs text-[#4A1A3D]/55">
                        Stuur mij een bericht.
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERSOONLIJKE BENADERING */}
      <section className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:gap-24">
            <div>
              <p className="mb-5 font-cinzel text-[11px] uppercase tracking-[0.22em] text-[#9A1E61]">
                Kraamzorg in Rotterdam en omgeving
              </p>

              <h2 className="font-cinzel text-3xl leading-[1.3] text-[#9A1E61] sm:text-4xl lg:text-5xl">
                Persoonlijk,
                <span className="block font-light italic text-[#4A1A3D]">
                  betrokken en vertrouwd.
                </span>
              </h2>
            </div>

            <div className="max-w-2xl lg:pb-2">
              <p className="font-sans text-base leading-[1.9] text-[#4A1A3D]/75 sm:text-lg">
                De komst van een baby brengt veel veranderingen met zich mee.
                Daarom vind ik het belangrijk dat je weet bij wie je terechtkunt.
                Ik luister naar jouw wensen en bespreek graag hoe ik je tijdens
                de kraamperiode kan ondersteunen.
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-12 border-t border-[#4A1A3D]/10 pt-12 md:grid-cols-2 md:gap-16 lg:mt-20">
            <div className="relative pl-7 sm:pl-9">
              <span className="absolute left-0 top-1 h-full w-px bg-[#9A1E61]/35" />

              <span className="mb-5 block font-cinzel text-xs tracking-[0.18em] text-[#9A1E61]">
                01 / Persoonlijke ondersteuning
              </span>

              <h3 className="mb-5 font-cinzel text-xl leading-relaxed text-[#4A1A3D] sm:text-2xl">
                Zorg die aansluit bij jouw gezin
              </h3>

              <p className="mb-6 font-sans text-sm leading-[1.9] text-[#4A1A3D]/70 sm:text-base">
                Ieder gezin en iedere kraamtijd is anders. Ik kijk naar wat jij
                en je baby nodig hebben en bied ondersteuning die daarbij past.
              </p>

              <ul className="space-y-3 font-sans text-sm text-[#4A1A3D]/80">
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-[#9A1E61]">✦</span>
                  Ondersteuning bij borstvoeding
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-[#9A1E61]">✦</span>
                  Uitleg en begeleiding bij babyverzorging
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 text-[#9A1E61]">✦</span>
                  Persoonlijke aandacht en advies
                </li>
              </ul>
            </div>

            <div className="relative pl-7 sm:pl-9">
              <span className="absolute left-0 top-1 h-full w-px bg-[#9A1E61]/35" />

              <span className="mb-5 block font-cinzel text-xs tracking-[0.18em] text-[#9A1E61]">
                02 / Kennismaken
              </span>

              <h3 className="mb-5 font-cinzel text-xl leading-relaxed text-[#4A1A3D] sm:text-2xl">
                Samen kijken naar de mogelijkheden
              </h3>

              <p className="mb-6 font-sans text-sm leading-[1.9] text-[#4A1A3D]/70 sm:text-base">
                Wil je graag kraamzorg regelen? Neem dan gerust contact met mij
                op. We bespreken je uitgerekende datum, je wensen en de
                mogelijkheden voor kraamzorg in jouw woonplaats.
              </p>

              <p className="font-sans text-sm leading-[1.9] text-[#4A1A3D]/70 sm:text-base">
                Ik vertel je graag meer over mijn werkwijze en beantwoord je
                vragen, zodat je weet waar je aan toe bent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACTFORMULIER */}
      <section
        id="contactformulier"
        className="relative overflow-hidden bg-[#FDF9F4] py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10 lg:px-14">
          <div className="grid items-start gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
            {/* FORMULIER INTRO */}
            <div className="lg:sticky lg:top-32">
              <p className="mb-5 font-cinzel text-[11px] uppercase tracking-[0.22em] text-[#9A1E61]">
                Ik luister graag naar je
              </p>

              <h2 className="font-cinzel text-3xl leading-[1.3] text-[#9A1E61] sm:text-4xl lg:text-[3.2rem]">
                Vertel me
                <span className="block font-light italic text-[#4A1A3D]">
                  wat je bezighoudt.
                </span>
              </h2>

              <p className="mt-7 font-sans text-base leading-[1.9] text-[#4A1A3D]/75">
                Vul het contactformulier in en vertel mij wat je wilt weten.
                Ik lees je bericht zorgvuldig en neem contact met je op.
              </p>

              <div className="mt-12 border-t border-[#4A1A3D]/15 pt-8">
                <p className="mb-6 font-cinzel text-sm uppercase tracking-[0.12em] text-[#4A1A3D]">
                  Rechtstreeks contact
                </p>

                <div className="space-y-5">
                  <a
                    href="mailto:info@marleyskraamzorg.nl"
                    className="flex items-center gap-3 font-sans text-sm text-[#4A1A3D]/75 transition-colors hover:text-[#9A1E61]"
                  >
                    <span className="text-[#9A1E61]">✉</span>
                    info@marleyskraamzorg.nl
                  </a>

                  <a
                    href="tel:0645041484"
                    className="flex items-center gap-3 font-sans text-sm text-[#4A1A3D]/75 transition-colors hover:text-[#9A1E61]"
                  >
                    <span className="text-[#9A1E61]">✦</span>
                    06-45041484
                  </a>
                </div>
              </div>
            </div>

            {/* FORMULIER */}
            <div className="relative bg-white p-6 shadow-[0_20px_70px_rgba(74,26,61,0.06)] sm:p-10 lg:p-12">
              <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#4A1A3D] via-[#9A1E61] to-[#F5C8D8]" />

              <div className="mb-9 border-b border-[#4A1A3D]/10 pb-7">
                <p className="mb-3 font-cinzel text-[10px] uppercase tracking-[0.2em] text-[#9A1E61]">
                  Marley&apos;s Kraamzorg
                </p>

                <h3 className="font-cinzel text-2xl text-[#4A1A3D] sm:text-3xl">
                  Contactformulier
                </h3>

                <p className="mt-3 font-sans text-sm leading-relaxed text-[#4A1A3D]/60">
                  De velden met een sterretje (*) zijn verplicht.
                </p>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-7"
              >
                {/* Honeypot voor eenvoudige spamrobots */}
                <div
                  className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
                  aria-hidden="true"
                >
                  <label htmlFor="contact-website">
                    Laat dit veld leeg
                  </label>
                  <input
                    id="contact-website"
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div>
                  <label htmlFor="contact-name" className={labelClass}>
                    Naam <span>*</span>
                  </label>

                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Je voor- en achternaam"
                    autoComplete="name"
                    maxLength={120}
                    className={inputClass("name")}
                    onChange={() => clearError("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "error-name" : undefined}
                    required
                  />

                  {errors.name && (
                    <p id="error-name" className={errorClass}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-email" className={labelClass}>
                      E-mailadres <span>*</span>
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="jouw@email.nl"
                      autoComplete="email"
                      maxLength={254}
                      className={inputClass("email")}
                      onChange={() => clearError("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "error-email" : undefined
                      }
                      required
                    />

                    {errors.email && (
                      <p id="error-email" className={errorClass}>
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className={labelClass}>
                      Telefoonnummer <span>*</span>
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      placeholder="06-12345678"
                      autoComplete="tel"
                      maxLength={40}
                      className={inputClass("phone")}
                      onChange={() => clearError("phone")}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? "error-phone" : undefined
                      }
                      required
                    />

                    {errors.phone && (
                      <p id="error-phone" className={errorClass}>
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-postcode" className={labelClass}>
                    Postcode en woonplaats <span>*</span>
                  </label>

                  <input
                    id="contact-postcode"
                    type="text"
                    name="postcode"
                    placeholder="1234 AB, Rotterdam"
                    autoComplete="postal-code"
                    maxLength={20}
                    className={inputClass("postcode")}
                    onChange={() => clearError("postcode")}
                    aria-invalid={Boolean(errors.postcode)}
                    aria-describedby={
                      errors.postcode ? "error-postcode" : undefined
                    }
                    required
                  />

                  {errors.postcode && (
                    <p id="error-postcode" className={errorClass}>
                      {errors.postcode}
                    </p>
                  )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-bevalling" className={labelClass}>
                      Bevalling <span>*</span>
                    </label>

                    <select
                      id="contact-bevalling"
                      name="bevalling"
                      defaultValue=""
                      className={selectClass("bevalling")}
                      onChange={() => clearError("bevalling")}
                      aria-invalid={Boolean(errors.bevalling)}
                      aria-describedby={
                        errors.bevalling ? "error-bevalling" : undefined
                      }
                      required
                    >
                      <option value="" disabled>
                        Maak een keuze
                      </option>
                      <option value="ziekenhuis-medisch">
                        Ziekenhuis (medische indicatie)
                      </option>
                      <option value="ziekenhuis-poliklinisch">
                        Ziekenhuis (poliklinisch)
                      </option>
                      <option value="thuisbevalling">
                        Thuisbevalling
                      </option>
                    </select>

                    {errors.bevalling && (
                      <p id="error-bevalling" className={errorClass}>
                        {errors.bevalling}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-due-date" className={labelClass}>
                      Uitgerekende datum <span>*</span>
                    </label>

                    <input
                      id="contact-due-date"
                      type="date"
                      name="dueDate"
                      className={inputClass("dueDate")}
                      onChange={() => clearError("dueDate")}
                      aria-invalid={Boolean(errors.dueDate)}
                      aria-describedby={
                        errors.dueDate ? "error-dueDate" : undefined
                      }
                      required
                    />

                    {errors.dueDate && (
                      <p id="error-dueDate" className={errorClass}>
                        {errors.dueDate}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-verloskundige"
                      className={labelClass}
                    >
                      Verloskundige
                    </label>

                    <input
                      id="contact-verloskundige"
                      type="text"
                      name="verloskundige"
                      placeholder="Naam van je verloskundige"
                      maxLength={150}
                      className={inputClass("verloskundige")}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-verzekeraar"
                      className={labelClass}
                    >
                      Zorgverzekeraar
                    </label>

                    <input
                      id="contact-verzekeraar"
                      type="text"
                      name="verzekeraar"
                      placeholder="Je zorgverzekeraar"
                      maxLength={150}
                      className={inputClass("verzekeraar")}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className={labelClass}>
                    Aanvullende informatie
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Heb je vragen of wil je iets vertellen over je wensen? Dat kan hier."
                    rows={5}
                    maxLength={5000}
                    className={`${inputClass("message")} min-h-[140px] resize-y`}
                  />
                </div>

                <fieldset>
                  <legend className={labelClass}>
                    Hoe heb je mij gevonden? <span>*</span>
                  </legend>

                  <div className="flex flex-wrap gap-3">
                    {[
                      { value: "google", label: "Google" },
                      {
                        value: "familie-vrienden",
                        label: "Familie en/of vrienden",
                      },
                      { value: "anders", label: "Anders" },
                    ].map((option) => (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-[#4A1A3D]/15 bg-white px-4 py-3 font-sans text-sm text-[#4A1A3D]/80 transition-all hover:border-[#9A1E61] hover:bg-[#9A1E61]/[0.03] has-[:checked]:border-[#9A1E61] has-[:checked]:bg-[#9A1E61]/[0.05]"
                      >
                        <input
                          type="radio"
                          name="gevonden"
                          value={option.value}
                          onChange={() => clearError("gevonden")}
                          className="h-4 w-4 accent-[#9A1E61]"
                          required
                        />

                        {option.label}
                      </label>
                    ))}
                  </div>

                  {errors.gevonden && (
                    <p className={errorClass}>{errors.gevonden}</p>
                  )}
                </fieldset>

                {/* VERZENDSTATUS */}
                {status === "success" && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="border border-emerald-200 bg-emerald-50 p-5"
                  >
                    <p className="font-cinzel text-sm text-emerald-800">
                      Bedankt voor je bericht
                    </p>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-emerald-800">
                      {statusMessage}
                    </p>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    aria-live="assertive"
                    className="border border-red-200 bg-red-50 p-5"
                  >
                    <p className="font-cinzel text-sm text-red-800">
                      Bericht niet verzonden
                    </p>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-red-700">
                      {statusMessage}
                    </p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex min-h-[58px] w-full items-center justify-center gap-3 bg-[#9A1E61] px-7 font-cinzel text-[11px] uppercase tracking-[0.17em] text-white transition-all duration-300 hover:bg-[#4A1A3D] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          stroke="currentColor"
                          strokeWidth="3"
                          opacity="0.25"
                        />
                        <path
                          d="M21 12a9 9 0 0 0-9-9"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      Bericht wordt verzonden
                    </>
                  ) : (
                    <>
                      <svg
                        width="17"
                        height="17"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m22 2-7 20-4-9-9-4Z" />
                        <path d="M22 2 11 13" />
                      </svg>
                      Bericht verzenden
                    </>
                  )}
                </button>

                <p className="text-center font-sans text-xs leading-relaxed text-[#4A1A3D]/50">
                  Je gegevens worden uitsluitend gebruikt om je aanvraag te
                  behandelen. Zie ook het privacybeleid van Marley&apos;s Kraamzorg.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
