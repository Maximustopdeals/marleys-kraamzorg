import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_FROM = "Marley's Kraamzorg <info@marleyskraamzorg.nl>";
const EMAIL_TO = "info@marleyskraamzorg.nl";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  postcode?: string;
  bevalling?: string;
  dueDate?: string;
  verloskundige?: string;
  verzekeraar?: string;
  message?: string;
  gevonden?: string;
  _gotcha?: string;
}

function clean(value: unknown, maxLength = 1000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  try {
    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY ontbreekt.");

      return NextResponse.json(
        {
          success: false,
          message: "De e-mailservice is tijdelijk niet beschikbaar.",
        },
        { status: 503 },
      );
    }

    let body: ContactPayload;

    try {
      body = (await request.json()) as ContactPayload;
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Ongeldige formuliergegevens.",
        },
        { status: 400 },
      );
    }

    // Honeypot: echte bezoekers laten dit verborgen veld leeg.
    if (clean(body._gotcha, 200)) {
      return NextResponse.json({ success: true });
    }

    const name = clean(body.name, 120);
    const email = clean(body.email, 254).toLowerCase();
    const phone = clean(body.phone, 40);
    const postcode = clean(body.postcode, 20);
    const bevalling = clean(body.bevalling, 100);
    const dueDate = clean(body.dueDate, 30);
    const verloskundige = clean(body.verloskundige, 150);
    const verzekeraar = clean(body.verzekeraar, 150);
    const message = clean(body.message, 5000);
    const gevonden = clean(body.gevonden, 150);

    // Verplichte velden controleren.
    if (
      !name ||
      !email ||
      !phone ||
      !postcode ||
      !bevalling ||
      !dueDate ||
      !gevonden
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Vul alle verplichte velden in.",
        },
        { status: 400 },
      );
    }

    // E-mailadres controleren.
    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Vul een geldig e-mailadres in.",
        },
        { status: 400 },
      );
    }

    // Alle formuliergegevens verzamelen.
    const fields = [
      ["Naam", name],
      ["E-mailadres", email],
      ["Telefoonnummer", phone],
      ["Postcode", postcode],
      ["Bevalling", bevalling],
      ["Uitgerekende datum", dueDate],
      ["Verloskundige", verloskundige || "Niet ingevuld"],
      ["Zorgverzekeraar", verzekeraar || "Niet ingevuld"],
      ["Hoe heb je mij gevonden?", gevonden],
      ["Bericht", message || "Geen aanvullend bericht"],
    ] as const;

    // HTML-waarden veilig voorbereiden.
    const htmlFields = fields
      .map(
        ([label, value]) => `
          <tr>
            <td
              width="38%"
              valign="top"
              style="
                padding: 13px 12px 13px 0;
                border-bottom: 1px solid #EEE7E9;
                color: #777777;
                font-size: 13px;
                line-height: 1.6;
                vertical-align: top;
              "
            >
              ${escapeHtml(label)}
            </td>

            <td
              width="62%"
              valign="top"
              style="
                padding: 13px 0;
                border-bottom: 1px solid #EEE7E9;
                color: #333333;
                font-size: 14px;
                line-height: 1.7;
                vertical-align: top;
                word-break: break-word;
              "
            >
              ${escapeHtml(value).replace(/\n/g, "<br />")}
            </td>
          </tr>
        `,
      )
      .join("");

    // Editorial Luxury - Magenta Edition e-mail.
    const html = `
      <!DOCTYPE html>
      <html lang="nl">
        <head>
          <meta charset="UTF-8" />
          <meta
            name="viewport"
            content="width=device-width, initial-scale=1.0"
          />
          <title>Nieuwe aanvraag kraamzorg</title>
        </head>

        <body
          style="
            margin: 0;
            padding: 0;
            background-color: #FDF9F4;
            font-family: Arial, Helvetica, sans-serif;
            color: #333333;
          "
        >
          <table
            role="presentation"
            width="100%"
            cellpadding="0"
            cellspacing="0"
            border="0"
            style="
              width: 100%;
              background-color: #FDF9F4;
              padding: 32px 12px;
            "
          >
            <tr>
              <td align="center">

                <table
                  role="presentation"
                  width="100%"
                  cellpadding="0"
                  cellspacing="0"
                  border="0"
                  style="
                    width: 100%;
                    max-width: 640px;
                    border-collapse: separate;
                    border-spacing: 0;
                  "
                >

                  <!-- Header -->
                  <tr>
                    <td
                      style="
                        background-color: #4A1A3D;
                        padding: 36px 32px;
                        border-radius: 12px 12px 0 0;
                      "
                    >
                      <p
                        style="
                          margin: 0 0 14px;
                          color: #F5C8D8;
                          font-size: 11px;
                          line-height: 1.5;
                          letter-spacing: 2px;
                          text-transform: uppercase;
                        "
                      >
                        Persoonlijke kraamzorg
                      </p>

                      <h1
                        style="
                          margin: 0;
                          color: #FFFFFF;
                          font-family: Georgia, 'Times New Roman', serif;
                          font-size: 29px;
                          font-weight: normal;
                          line-height: 1.35;
                        "
                      >
                        Nieuwe aanvraag kraamzorg
                      </h1>

                      <p
                        style="
                          margin: 14px 0 0;
                          color: #F5C8D8;
                          font-size: 14px;
                          line-height: 1.8;
                        "
                      >
                        Er is een nieuw contactformulier via de website ontvangen.
                      </p>

                      <table
                        role="presentation"
                        width="48"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="margin-top: 23px;"
                      >
                        <tr>
                          <td
                            height="3"
                            style="
                              height: 3px;
                              background-color: #9A1E61;
                              font-size: 0;
                              line-height: 0;
                            "
                          >
                            &nbsp;
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Introductie -->
                  <tr>
                    <td
                      style="
                        background-color: #FFFFFF;
                        padding: 30px 32px 12px;
                      "
                    >
                      <p
                        style="
                          margin: 0;
                          color: #4A1A3D;
                          font-size: 15px;
                          line-height: 1.8;
                        "
                      >
                        Er is een nieuwe aanvraag binnengekomen.
                        Hieronder vindt u de gegevens van de aanvrager.
                      </p>
                    </td>
                  </tr>

                  <!-- Aanvragergegevens -->
                  <tr>
                    <td
                      style="
                        background-color: #FFFFFF;
                        padding: 20px 32px 34px;
                      "
                    >
                      <h2
                        style="
                          margin: 0 0 20px;
                          color: #9A1E61;
                          font-family: Georgia, 'Times New Roman', serif;
                          font-size: 22px;
                          font-weight: normal;
                          line-height: 1.4;
                        "
                      >
                        Gegevens aanvrager
                      </h2>

                      <table
                        role="presentation"
                        width="100%"
                        cellpadding="0"
                        cellspacing="0"
                        border="0"
                        style="
                          width: 100%;
                          border-collapse: collapse;
                        "
                      >
                        ${htmlFields}
                      </table>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td
                      align="center"
                      style="
                        background-color: #4A1A3D;
                        padding: 28px 24px;
                        border-radius: 0 0 12px 12px;
                        text-align: center;
                      "
                    >
                      <p
                        style="
                          margin: 0 0 8px;
                          color: #FFFFFF;
                          font-family: Georgia, 'Times New Roman', serif;
                          font-size: 20px;
                          line-height: 1.4;
                        "
                      >
                        Marley's Kraamzorg
                      </p>

                      <p
                        style="
                          margin: 0;
                          color: #F5C8D8;
                          font-size: 12px;
                          line-height: 1.8;
                        "
                      >
                        Persoonlijke aandacht, vanaf het eerste contact.
                      </p>

                      <p
                        style="
                          margin: 14px 0 0;
                          color: #FFFFFF;
                          font-size: 12px;
                          line-height: 1.6;
                        "
                      >
                        info@marleyskraamzorg.nl
                      </p>
                    </td>
                  </tr>

                </table>

              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    // Platte tekstversie voor e-mailprogramma's zonder HTML-weergave.
    const text = [
      "MARLEY'S KRAAMZORG",
      "NIEUWE AANVRAAG KRAAMZORG",
      "",
      "Er is een nieuwe aanvraag via de website ontvangen.",
      "",
      ...fields.map(([label, value]) => `${label}: ${value}`),
      "",
      "Marley's Kraamzorg",
      "info@marleyskraamzorg.nl",
    ].join("\n");

    // E-mail via Resend verzenden.
    const { error } = await resend.emails.send({
      from: EMAIL_FROM,
      to: [EMAIL_TO],
      replyTo: email,
      subject: `Nieuwe aanvraag kraamzorg | ${name}`,
      html,
      text,
    });

    if (error) {
      console.error("Resend verzendfout:", error);

      return NextResponse.json(
        {
          success: false,
          message:
            "Het bericht kon niet worden verzonden. Probeer het later opnieuw.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API-fout:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Er is iets misgegaan. Probeer het later opnieuw.",
      },
      { status: 500 },
    );
  }
}
