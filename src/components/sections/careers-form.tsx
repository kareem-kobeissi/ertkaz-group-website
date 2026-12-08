"use client";

import { ArrowUpLeft, ArrowUpRight } from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";

import { careersResumeMaxBytes } from "@/data/careers";
import type { Locale } from "@/lib/i18n/config";
import styles from "./careers-form.module.css";

const labels = {
  en: {
    title: "Job application", first: "First name", last: "Last name", phone: "Phone number", email: "Email",
    letter: "Cover letter", resume: "Résumé (optional)", fileHint: "PDF, up to 5 MB.", trap: "Leave this field blank",
    consent: "I agree to share these details and any attached résumé with ERTKAZ GROUP for recruitment purposes.",
    submit: "Apply", sending: "Sending your application…", sent: "Your application was accepted for delivery. Thank you for applying.",
    partial: "One recruitment mailbox accepted your application. Delivery to the second mailbox couldn’t be confirmed.",
    invalid: "Please check your details and try again.", file_type: "Please attach a PDF file.",
    file_size: "Please attach a PDF no larger than 5 MB.", rate_limited: "Too many applications were submitted. Please try again later.",
    delivery: "We couldn’t confirm delivery. Please try again later.",
  },
  ar: {
    title: "طلب توظيف", first: "الاسم الأول", last: "اسم العائلة", phone: "رقم الهاتف", email: "البريد الإلكتروني",
    letter: "خطاب التقديم", resume: "السيرة الذاتية (اختياري)", fileHint: "ملف PDF بحد أقصى ٥ ميغابايت.", trap: "اترك هذا الحقل فارغًا",
    consent: "أوافق على مشاركة هذه البيانات والسيرة الذاتية المرفقة، إن وُجدت، مع مجموعة ERTKAZ لأغراض التوظيف.",
    submit: "إرسال الطلب", sending: "جارٍ إرسال طلبك…", sent: "تم قبول طلبك للإرسال. شكرًا لتقديمك.",
    partial: "قُبل طلبك في أحد بريدَي التوظيف، لكن تعذّر تأكيد وصوله إلى البريد الآخر.",
    invalid: "يرجى مراجعة بياناتك والمحاولة مجددًا.", file_type: "يرجى إرفاق ملف PDF.",
    file_size: "يرجى إرفاق ملف PDF لا يتجاوز ٥ ميغابايت.", rate_limited: "تم إرسال عدد كبير من الطلبات. يرجى المحاولة لاحقًا.",
    delivery: "تعذّر تأكيد الإرسال. يرجى المحاولة لاحقًا.",
  },
} as const;

type Feedback = { message: string; kind: "error" | "status" };

export function CareersForm({ locale }: { locale: Locale }) {
  const copy = labels[locale], id = useId();
  const Arrow = locale === "ar" ? ArrowUpLeft : ArrowUpRight;
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget, data = new FormData(form);
    const resume = data.get("resume");
    if (resume instanceof File) {
      if (!resume.name && !resume.size) data.delete("resume");
      else if (resume.size > careersResumeMaxBytes || !/\.pdf$/i.test(resume.name)) {
        setFeedback({ kind: "error", message: resume.size > careersResumeMaxBytes ? copy.file_size : copy.file_type });
        return;
      }
    }
    const controller = new AbortController(), timeout = window.setTimeout(() => controller.abort(), 50000);
    submitting.current = true;
    setBusy(true);
    setFeedback(undefined);
    try {
      const response = await fetch("/api/careers/", { method: "POST", body: data, signal: controller.signal });
      const result = await response.json().catch(() => null) as { ok?: boolean; partial?: boolean; error?: string } | null;
      if (!response.ok || result?.ok !== true) {
        setFeedback({ kind: "error", message: response.status === 413 ? copy.file_size
          : response.status === 429 ? copy.rate_limited : result?.error === "file_type" ? copy.file_type
          : response.status === 400 ? copy.invalid : copy.delivery });
        return;
      }
      setFeedback({ kind: "status", message: result.partial ? copy.partial : copy.sent });
      form.reset();
    } catch {
      setFeedback({ kind: "error", message: copy.delivery });
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
      submitting.current = false;
    }
  }

  return (
    <form action="/api/careers/" method="post" encType="multipart/form-data" onSubmit={submit}
      className={styles.form} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{copy.title}</h2>
      <input type="hidden" name="locale" value={locale} />
      <fieldset disabled={busy} aria-labelledby={`${id}-title`} className={styles.fields}>
        <label>{copy.first}<input name="firstName" autoComplete="given-name" maxLength={80} required /></label>
        <label>{copy.last}<input name="lastName" autoComplete="family-name" maxLength={80} required /></label>
        <label>{copy.phone}<input name="phone" type="tel" autoComplete="tel" maxLength={40} dir="ltr" required /></label>
        <label>{copy.email}<input name="email" type="email" autoComplete="email" maxLength={254} dir="ltr" required /></label>
        <label className={styles.wide}>{copy.letter}<textarea name="coverLetter" rows={6} minLength={10} maxLength={5000} required /></label>
        <label className={styles.wide}>{copy.resume}
          <input name="resume" type="file" accept=".pdf,application/pdf" aria-describedby={`${id}-file-hint`} />
          <span id={`${id}-file-hint`} className={styles.hint}>{copy.fileHint}</span>
        </label>
        <div hidden><label>{copy.trap}<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
        <label className={`${styles.wide} ${styles.consent}`}><input name="consent" type="checkbox" required /><span>{copy.consent}</span></label>
      </fieldset>
      <button type="submit" className={styles.button} disabled={busy}>{copy.submit}<Arrow size={18} aria-hidden="true" /></button>
      <div className={styles.feedback}>
        <p role="status">{busy ? copy.sending : feedback?.kind === "status" ? feedback.message : ""}</p>
        <p role="alert">{feedback?.kind === "error" ? feedback.message : ""}</p>
      </div>
    </form>
  );
}
