import { createHash } from "node:crypto";
import nodemailer from "nodemailer";

import { careersResumeMaxBytes } from "@/data/careers";
import { companyContact } from "@/data/company-contact";
import { EnquiryLimiter, isEmail } from "@/lib/server/enquiry-validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const recipients = [companyContact.emails.general.label, "support@ertkazgroup.com"];
const maxBodyBytes = careersResumeMaxBytes + 64 * 1024;
const limiter = new EnquiryLimiter();
const reply = (status: number, body: Record<string, unknown>) => Response.json(body, {
  status,
  headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", ...(status === 429 ? { "Retry-After": "900" } : {}) },
});

async function readApplication(request: Request, contentType: string) {
  if (Number(request.headers.get("content-length")) > maxBodyBytes) throw new RangeError("Body too large");
  if (!request.body) throw new Error("Missing body");
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  try {
    while (true) {
      const part = await reader.read();
      if (part.done) break;
      size += part.value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        throw new RangeError("Body too large");
      }
      chunks.push(part.value);
    }
  } finally {
    reader.releaseLock();
  }
  return new Response(Buffer.concat(chunks), { headers: { "Content-Type": contentType } }).formData();
}

function field(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function validName(value: string) {
  return value.length > 0 && value.length <= 80 && ![...value].some(character => {
    const code = character.charCodeAt(0);
    return code < 32 || code === 127;
  });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const allowedOrigins = new Set([
    "https://ertkazgroup.com", "https://www.ertkazgroup.com",
    ...(process.env.NODE_ENV !== "production" ? [new URL(request.url).origin] : []),
  ]);
  if (!origin || !allowedOrigins.has(origin)) return reply(403, { error: "invalid_origin" });
  const type = request.headers.get("content-type") ?? "";
  if (type.split(";")[0].trim().toLowerCase() !== "multipart/form-data") {
    return reply(415, { error: "invalid_content_type" });
  }

  const ip = request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const fingerprint = createHash("sha256").update(ip.slice(0, 128)).digest("hex");
  if (!limiter.allow(fingerprint)) return reply(429, { error: "rate_limited" });

  let form: FormData;
  try {
    form = await readApplication(request, type);
  } catch (error) {
    return reply(error instanceof RangeError ? 413 : 400, { error: error instanceof RangeError ? "file_size" : "invalid_application" });
  }

  const first = field(form, "firstName"), last = field(form, "lastName");
  const email = field(form, "email"), phone = field(form, "phone"), letter = field(form, "coverLetter");
  const locale = field(form, "locale");
  if (!validName(first) || !validName(last) || !isEmail(email) ||
    phone.length > 40 || !/^[+()\d\u0660-\u0669\u06f0-\u06f9 .-]+$/.test(phone) ||
    (phone.match(/[\d\u0660-\u0669\u06f0-\u06f9]/g)?.length ?? 0) < 5 ||
    letter.length < 10 || letter.length > 5000 || letter.includes(String.fromCharCode(0)) ||
    form.get("website") !== "" || form.get("consent") !== "on" || (locale !== "en" && locale !== "ar")) {
    return reply(400, { error: "invalid_application" });
  }

  const resume = form.get("resume");
  let attachment: Buffer | undefined;
  if (form.getAll("resume").length > 1 || typeof resume === "string") return reply(400, { error: "file_type" });
  if (resume && (resume.size > 0 || resume.name !== "")) {
    if (resume.size > careersResumeMaxBytes) return reply(413, { error: "file_size" });
    if (!/\.pdf$/i.test(resume.name) || (resume.type && !["application/pdf", "application/octet-stream"].includes(resume.type))) {
      return reply(400, { error: "file_type" });
    }
    // Check the PDF signature. Serve no uploaded files and never use the supplied filename.
    attachment = Buffer.from(await resume.arrayBuffer());
    if (attachment.subarray(0, 5).toString("ascii") !== "%PDF-") return reply(400, { error: "file_type" });
  }

  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD;
  const host = process.env.SMTP_HOST?.trim() || "smtp.hostinger.com";
  const port = Number(process.env.SMTP_PORT || 465);
  if (!user || !password || !isEmail(user) || !user.toLowerCase().endsWith("@ertkazgroup.com") || !/^[a-z\d.-]{1,253}$/i.test(host) || ![465, 587].includes(port)) {
    return reply(503, { error: "delivery_unavailable" });
  }

  const transport = nodemailer.createTransport({
    host, port, secure: port === 465, requireTLS: true, auth: { user, pass: password },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
    tls: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  });
  try {
    const ar = locale === "ar";
    const result = await transport.sendMail({
      from: { name: "ERTKAZ GROUP Careers", address: user },
      to: recipients,
      replyTo: { name: `${first} ${last}`, address: email },
      subject: ar ? "طلب توظيف عبر موقع مجموعة ERTKAZ" : "ERTKAZ GROUP website job application",
      text: [
        `${ar ? "الاسم الأول" : "First name"}: ${first}`,
        `${ar ? "اسم العائلة" : "Last name"}: ${last}`,
        `${ar ? "الهاتف" : "Phone"}: ${phone}`,
        `${ar ? "البريد الإلكتروني" : "Email"}: ${email}`,
        "", ar ? "خطاب التقديم:" : "Cover letter:", letter,
      ].join("\n"),
      attachments: attachment ? [{ filename: "resume.pdf", content: attachment, contentType: "application/pdf" }] : [],
      headers: { "Auto-Submitted": "auto-generated", "X-Auto-Response-Suppress": "All" },
      disableFileAccess: true, disableUrlAccess: true,
    });
    const accepted = result.accepted?.length ?? 0;
    if (!accepted) return reply(502, { error: "delivery_unconfirmed" });
    return reply(200, { ok: true, partial: accepted < recipients.length });
  } catch {
    // Do not log application data, attachments, or SMTP credentials.
    console.error("[careers] SMTP delivery could not be confirmed.");
    return reply(502, { error: "delivery_unconfirmed" });
  } finally {
    transport.close();
  }
}
