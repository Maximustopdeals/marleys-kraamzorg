import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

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

function emailLayout(title: string, intro: string, content: string) {
  return `<!DOCTYPE html>
<html lang="nl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin:0;padding:0;background-color:#FDF9F4;font-family:Arial,Helvetica,sans-serif;color:#333333;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#FDF9F4;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;border-collapse:separate;border-spacing:0;">
          <tr>
            <td style="background-color:#4A1A3D;padding:36px 32px;border-radius:12px 12px 0 0;">
              <p style="margin:0 0 14px;color:#F5C8D8;font-size:11px;line-height:1.5;letter-spacing:2px;text-transform:uppercase;">
                Persoonlijke kraamzorg
              </p>
              <h1 style="margin:0;color:#FFFFFF;font-family:Georgia,'Times New Roman',serif;font-size:29px;font-weight:normal;line-height:1.35;">
                ${escapeHtml(title)}
              </h1>
              <p style="margin:14px 0 0;color:#F5C8D8;font-size:14px;line-height:1.8;">
                ${escapeHtml(intro)}
              </p>
              <table role="presentation" width="48" cellpadding="0" cellspacing="0" border="0" style="margin-top:23px;">
                <tr>
                  <td height="3" style="height:3px;background-color:#9A1E61;font-size:0;line-height:0;">&nbsp;</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#FFFFFF;padding:30px 32px 34px;">
              ${content}
            </td>
          </tr>
          <tr>
            <td align="center" style="background-color:#4A1A3D;padding:28px 24px;border-radius:0 0 12px 12px;text-align:center;">
              <p style="margin:0 0 8px;color:#FFFFFF;font-family:Georgia,'Times New Roman',serif;font-size:20px;line-height:1.4;">
                Marley's Kraamzorg
              </p>
              <p style="margin:0;color:#F5C8D8;font-size:12px;line-height:1.8;">
                Persoonlijke aandacht, vanaf het eerste contact.
              </p>
              <p style="margin:14px 0 0;color:#FFFFFF;font-size:12px;line-height:1.6;">
                info@marleyskraamzorg.nl
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(request: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      console.error("RESEND_API_KEY ontbreekt.");

      return NextResponse.json(
        {
          success: false,
          message: "De e-mailservice is tijdelijk niet beschikbaar.",
        },
        { status: 503 },
      );
    }

    const resend = new Resend(apiKey);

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

    if (!isValidEmail(email)) {
      return NextResponse.json(
        {
          success: false,
          message: "Vul een geldig e-mailadres in.",
        },
        { status: 400 },
      );
    }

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

    // Gegevens voor de interne notificatie.
    const htmlFields = fields
      .map(
        ([label, value]) => `
          <tr>
            <td align="left" valign="top" style="padding:17px 18px 16px;border-bottom:1px solid #EEE7E9;text-align:left;vertical-align:top;">
              <p style="margin:0 0 7px;color:#777777;font-size:12px;line-height:1.5;font-weight:bold;letter-spacing:0.3px;text-align:left;">${escapeHtml(label)}</p>
              <p style="margin:0;color:#333333;font-size:14px;line-height:1.7;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;word-wrap:break-word;word-break:break-word;">${escapeHtml(value)}</p>
            </td>
          </tr>
        `,
      )
      .join("");

    const internalHtml = emailLayout(
      "Nieuwe aanvraag kraamzorg",
      "Er is een nieuw contactformulier via de website ontvangen.",
      `
        <p style="margin:0 0 24px;color:#4A1A3D;font-size:15px;line-height:1.8;">
          Er is een nieuwe aanvraag binnengekomen. Hieronder vindt u de gegevens van de aanvrager.
        </p>
        <h2 style="margin:0 0 20px;color:#9A1E61;font-family:Georgia,'Times New Roman',serif;font-size:22px;font-weight:normal;line-height:1.4;">
          Gegevens aanvrager
        </h2>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;">
          ${htmlFields}
        </table>
      `,
    );

    const internalText = [
      "MARLEY'S KRAAMZORG",
      "NIEUWE AANVRAAG KRAAMZORG",
      "",
      "Er is een nieuwe aanvraag via de website ontvangen.",
      "",
      ...fields.flatMap(([label, value], index) =>
        index === 0 ? [`${label}\n${value}`] : ["", `${label}\n${value}`],
      ),
      "",
      "Marley's Kraamzorg",
      "info@marleyskraamzorg.nl",
    ].join("\n");

    // Afzonderlijke bevestiging voor de aanvrager.
    const customerHtml = emailLayout(
      "Bedankt voor uw aanvraag",
      "Uw bericht is goed bij ons aangekomen.",
      `
        <p style="margin:0 0 18px;color:#4A1A3D;font-size:16px;line-height:1.8;">
          Beste ${escapeHtml(name)},
        </p>
        <p style="margin:0 0 18px;color:#333333;font-size:15px;line-height:1.8;">
          Hartelijk dank voor uw aanvraag en uw interesse in Marley's Kraamzorg.
          Fijn dat u contact met mij heeft opgenomen.
        </p>
        <p style="margin:0 0 18px;color:#333333;font-size:15px;line-height:1.8;">
          Ik heb uw gegevens in goede orde ontvangen en neem persoonlijk contact met u op om uw aanvraag te bespreken.
        </p>
        <p style="margin:0 0 24px;color:#333333;font-size:15px;line-height:1.8;">
          Heeft u in de tussentijd nog vragen? U kunt reageren op deze e-mail.
        </p>
        <p style="margin:0;color:#4A1A3D;font-size:15px;line-height:1.8;">
          Hartelijke groet,<br />
          <strong>Marley's Kraamzorg</strong>
        </p>
      `,
    );

    const customerText = [
      "MARLEY'S KRAAMZORG",
      "BEDANKT VOOR UW AANVRAAG",
      "",
      `Beste ${name},`,
      "",
      "Hartelijk dank voor uw aanvraag en uw interesse in Marley's Kraamzorg.",
      "Fijn dat u contact met mij heeft opgenomen.",
      "",
      "Ik heb uw gegevens in goede orde ontvangen en neem persoonlijk contact met u op om uw aanvraag te bespreken.",
      "",
      "Heeft u in de tussentijd nog vragen? U kunt reageren op deze e-mail.",
      "",
      "Hartelijke groet,",
      "Marley's Kraamzorg",
      "info@marleyskraamzorg.nl",
    ].join("\n");

    // Beide e-mails afzonderlijk via Resend versturen.
    const [internalResult, customerResult] = await Promise.all([
      resend.emails.send({
        from: EMAIL_FROM,
        to: [EMAIL_TO],
        replyTo: email,
        subject: `Nieuwe aanvraag kraamzorg | ${name}`,
        html: internalHtml,
        text: internalText,
      }),
      resend.emails.send({
        from: EMAIL_FROM,
        to: [email],
        replyTo: EMAIL_TO,
        subject: "Bedankt voor uw aanvraag | Marley's Kraamzorg",
        html: customerHtml,
        text: customerText,
      }),
    ]);

    if (internalResult.error) {
      console.error("Resend interne notificatie mislukt:", internalResult.error);
    }

    if (customerResult.error) {
      console.error("Resend klantbevestiging mislukt:", customerResult.error);
    }

    if (internalResult.error || customerResult.error) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Niet alle e-mails konden worden verzonden. Neem indien nodig rechtstreeks contact op.",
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
