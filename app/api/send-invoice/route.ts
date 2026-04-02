import nodemailer from "nodemailer";

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function invoiceEmailHtml(params: {
  name: string;
  email: string;
  productName: string;
  productDescription: string;
  brandName: string;
  paypalLink: string;
  siteUrl: string;
}) {
  const safe = {
    name: escapeHtml(params.name),
    email: escapeHtml(params.email),
    productName: escapeHtml(params.productName),
    productDescription: escapeHtml(params.productDescription),
    brandName: escapeHtml(params.brandName),
    paypalLink: escapeHtml(params.paypalLink),
    siteUrl: escapeHtml(params.siteUrl),
  };

  const refundUrl = `${safe.siteUrl}/refund-policy`;
  const termsUrl = `${safe.siteUrl}/terms-of-service`;
  const supportEmail = "mohamedbakou309@gmail.com";
  const senderLabel = "Mouhamed's Digital Studio";

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Your order is ready!</title>
  </head>
  <body style="margin:0;padding:0;background:#0b1222;font-family:Inter,Arial,Helvetica,sans-serif;color:#0f172a;">
    <div style="max-width:720px;margin:0 auto;padding:28px;">
      <div style="background:#111827;border:1px solid rgba(56,189,248,0.24);border-radius:18px;overflow:hidden;">
        <div style="padding:22px 22px 14px 22px;border-bottom:1px solid rgba(255,255,255,0.10);background:linear-gradient(110deg, rgba(56,189,248,0.16), rgba(56,189,248,0.02), rgba(17,24,39,1));">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;">
            <div>
              <div style="letter-spacing:.22em;text-transform:uppercase;font-size:12px;color:#bae6fd;">${safe.brandName}</div>
              <div style="font-size:20px;font-weight:700;color:#ffffff;margin-top:6px;">Your order is ready!</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:12px;color:#cbd5e1;">From</div>
              <div style="font-size:14px;color:#e2e8f0;font-weight:600;">${senderLabel}</div>
            </div>
          </div>
        </div>

        <div style="padding:22px;">
          <div style="background:#0b1222;border:1px solid rgba(255,255,255,0.10);border-radius:14px;padding:16px;">
            <div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;">
              <div>
                <div style="font-size:12px;color:#94a3b8;">To</div>
                <div style="font-size:14px;color:#e2e8f0;font-weight:700;margin-top:4px;">${safe.name}</div>
                <div style="font-size:13px;color:#cbd5e1;margin-top:2px;">${safe.email}</div>
              </div>
              <div style="text-align:right;">
                <div style="font-size:12px;color:#94a3b8;">Product</div>
                <div style="font-size:14px;color:#e2e8f0;font-weight:700;margin-top:4px;">${safe.productName}</div>
              </div>
            </div>
            <p style="margin:14px 0 0 0;font-size:13px;line-height:1.6;color:#94a3b8;">
              ${safe.productDescription}
            </p>
          </div>

          <p style="margin:18px 0 0 0;font-size:14px;line-height:1.6;color:#cbd5e1;">
            Hello ${safe.name}, thanks for your interest in ${safe.brandName}.
            Your order is ready — you can complete it using the secure link below and you’ll receive your digital assets right after payment:
          </p>

          <div style="margin:18px 0 0 0;">
            <a href="${safe.paypalLink}" style="display:inline-block;background:rgba(56,189,248,0.16);border:1px solid rgba(56,189,248,0.45);color:#e0f2fe;text-decoration:none;padding:12px 16px;border-radius:12px;font-weight:700;font-size:14px;">
              Complete checkout (SellApp)
            </a>
            <div style="font-size:12px;color:#94a3b8;margin-top:10px;">
              If the button doesn’t work, copy/paste this link: <span style="color:#7dd3fc;">${safe.paypalLink}</span>
            </div>
          </div>

          <div style="margin-top:22px;border-top:1px solid rgba(255,255,255,0.10);padding-top:16px;">
            <div style="font-size:12px;color:#94a3b8;line-height:1.7;">
              Links: <a href="${refundUrl}" style="color:#7dd3fc;text-decoration:none;">Refund Policy</a> ·
              <a href="${termsUrl}" style="color:#7dd3fc;text-decoration:none;">Terms of Service</a>
              <br />
              Support: <a href="mailto:${supportEmail}" style="color:#7dd3fc;text-decoration:none;">${supportEmail}</a>
            </div>
          </div>
        </div>
      </div>

      <div style="margin-top:14px;font-size:11px;color:#64748b;line-height:1.6;text-align:center;">
        This message was sent to ${safe.email}. If you did not request an invoice, please ignore this email.
      </div>
    </div>
  </body>
</html>`;
}

type SendInvoicePayload = {
  fullName: string;
  email: string;
  country: string;
  productName: string;
  productPrice: string;
  productDescription: string;
  brandName: string;
  paypalLink: string;
};

export async function POST(req: Request) {
  let body: SendInvoicePayload | null = null;
  try {
    body = (await req.json()) as SendInvoicePayload;
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON body." }, { status: 400 });
  }

  const fullName = (body?.fullName ?? "").trim();
  const email = (body?.email ?? "").trim();
  const country = (body?.country ?? "").trim();
  const productName = (body?.productName ?? "").trim();
  const productPrice = (body?.productPrice ?? "").trim();
  const productDescription = (body?.productDescription ?? "").trim();
  const brandName = (body?.brandName ?? "").trim();
  const paypalLink = (body?.paypalLink ?? "").trim();

  if (
    !fullName ||
    !email ||
    !country ||
    !productName ||
    !productPrice ||
    !productDescription ||
    !brandName ||
    !paypalLink
  ) {
    return Response.json(
      { ok: false, error: "Missing required fields." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ ok: false, error: "Invalid email address." }, { status: 400 });
  }

  if (!/^https?:\/\//.test(paypalLink)) {
    return Response.json({ ok: false, error: "Invalid payment link." }, { status: 400 });
  }

  const host = process.env.SMTP_HOST;
  const port = process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : undefined;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : undefined;

  if (!host || !port || !user || !pass) {
    return Response.json(
      {
        ok: false,
        error:
          "Email service not configured. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS in .env.local.",
      },
      { status: 500 },
    );
  }

  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "http://localhost:3000";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: secure ?? port === 465,
    auth: { user, pass },
  });

  const subject = `${productName}: ${productDescription}`;

  const html = invoiceEmailHtml({
    name: fullName,
    email,
    productName,
    productDescription,
    brandName,
    paypalLink,
    siteUrl,
  });

  const adminEmail =
    process.env.ADMIN_NOTIFY_EMAIL?.trim() || "mohamedbakou309@gmail.com";
  const submittedAtIso = new Date().toISOString();

  const adminSubject = `New order lead: ${productName} (${productPrice})`;
  const adminHtml = `<!doctype html>
<html>
  <head><meta charset="utf-8" /></head>
  <body style="margin:0;padding:0;background:#0b1222;font-family:Inter,Arial,Helvetica,sans-serif;color:#e2e8f0;">
    <div style="max-width:720px;margin:0 auto;padding:22px;">
      <div style="background:#111827;border:1px solid rgba(56,189,248,0.24);border-radius:16px;padding:18px;">
        <div style="font-weight:800;font-size:18px;color:#ffffff;">New order notification</div>
        <div style="margin-top:10px;font-size:13px;line-height:1.7;color:#cbd5e1;">
          <div><strong>Buyer:</strong> ${escapeHtml(fullName)} (${escapeHtml(email)})</div>
          <div><strong>Country:</strong> ${escapeHtml(country)}</div>
          <div><strong>Product:</strong> ${escapeHtml(productName)}</div>
          <div><strong>Description:</strong> ${escapeHtml(productDescription)}</div>
          <div><strong>Price:</strong> ${escapeHtml(productPrice)}</div>
          <div><strong>Checkout link:</strong> <a href="${escapeHtml(paypalLink)}" style="color:#7dd3fc;">${escapeHtml(paypalLink)}</a></div>
          <div><strong>Submitted at:</strong> ${escapeHtml(submittedAtIso)}</div>
        </div>
      </div>
    </div>
  </body>
</html>`;

  try {
    await transporter.sendMail({
      from: `"Mouhamed's | DataDraft Solutions" <mohamedbakou309@gmail.com>`,
      to: email,
      subject,
      html,
      text: `Hello ${fullName}, thanks for your interest in ${brandName}.\n\n${productName}: ${productDescription}\n\nYour order is ready — complete it using the secure link below and you’ll receive your assets right after payment: ${paypalLink}\n\nRefund Policy: ${siteUrl}/refund-policy\nTerms of Service: ${siteUrl}/terms-of-service\nSupport: mohamedbakou309@gmail.com`,
    });
    await transporter.sendMail({
      from: `"Mouhamed's | DataDraft Solutions" <mohamedbakou309@gmail.com>`,
      to: adminEmail,
      subject: adminSubject,
      html: adminHtml,
      text: `New order notification\n\nBuyer: ${fullName} (${email})\nCountry: ${country}\nProduct: ${productName}\nDescription: ${productDescription}\nPrice: ${productPrice}\nCheckout link: ${paypalLink}\nSubmitted at: ${submittedAtIso}`,
    });
  } catch {
    return Response.json(
      { ok: false, error: "Failed to send invoice email. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true }, { status: 200 });
}

