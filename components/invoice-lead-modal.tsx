"use client";

import { useId, useMemo, useState } from "react";

type InvoiceLeadModalProps = {
  open: boolean;
  onClose: () => void;
  productName: string;
  productPrice: string;
  productDescription: string;
  brandName: string;
  paypalLink: string;
};

type Status =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; email: string }
  | { type: "error"; message: string };

export default function InvoiceLeadModal(props: InvoiceLeadModalProps) {
  const nameId = useId();
  const emailId = useId();
  const countryId = useId();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const warningText = useMemo(
    () =>
      "Note: Please ensure your email is 100% correct. Your secure invoice and digital assets will be sent to this address; if the email is incorrect, the invoice will be lost.",
    [],
  );

  if (!props.open) return null;

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedCountry = country.trim();

    if (!trimmedName || !trimmedEmail || !trimmedCountry) {
      setStatus({ type: "error", message: "Please complete all fields." });
      return;
    }

    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/send-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          email: trimmedEmail,
          country: trimmedCountry,
          productName: props.productName,
          productPrice: props.productPrice,
          productDescription: props.productDescription,
          brandName: props.brandName,
          paypalLink: props.paypalLink,
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setStatus({
          type: "error",
          message: json.error || "Something went wrong. Please try again.",
        });
        return;
      }

      setStatus({ type: "success", email: trimmedEmail });
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again.",
      });
    }
  }

  function close() {
    props.onClose();
    setStatus({ type: "idle" });
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Get your payment link form"
    >
      <button
        type="button"
        onClick={close}
        className="absolute inset-0 bg-black/60"
        aria-label="Close modal"
      />

      <div className="glass-card relative w-full max-w-lg rounded-3xl p-6 md:p-8">
        <div className="absolute inset-0 rounded-3xl bg-[linear-gradient(110deg,rgba(56,189,248,0.12)_0%,rgba(56,189,248,0.02)_35%,transparent_60%)]" />

        <div className="relative">
          {status.type === "success" ? (
            <div className="rounded-2xl border border-sky-300/25 bg-slate-950/30 p-5">
              <p className="font-heading text-lg font-semibold text-white">
                Your order is ready!
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                I’ve sent your payment link to{" "}
                <span className="font-medium text-sky-200">{status.email}</span>.
                Please check your inbox (and spam folder) to complete your order.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex rounded-lg border border-sky-300/45 bg-sky-300/15 px-4 py-2 text-sm font-medium text-sky-100 transition hover:border-sky-300/80 hover:bg-sky-300/25"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <>
              <p className="inline-flex rounded-full border border-sky-300/35 bg-sky-300/10 px-3 py-1 text-xs tracking-[0.18em] text-sky-200 uppercase">
                Get your payment link
              </p>
              <h2 className="font-heading mt-4 text-2xl font-semibold text-white">
                {props.productName}
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Enter your details and I’ll email you a secure payment link.
              </p>

              <form onSubmit={onSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor={nameId} className="text-sm text-slate-200">
                    Full Name
                  </label>
                  <input
                    id={nameId}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-300/60"
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                </div>

                <div>
                  <label htmlFor={emailId} className="text-sm text-slate-200">
                    Email Address
                  </label>
                  <input
                    id={emailId}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-300/60"
                    placeholder="you@company.com"
                    autoComplete="email"
                    inputMode="email"
                  />
                  <p className="mt-2 text-xs leading-relaxed text-amber-200/90">
                    {warningText}
                  </p>
                </div>

                <div>
                  <label htmlFor={countryId} className="text-sm text-slate-200">
                    Country
                  </label>
                  <input
                    id={countryId}
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-white/15 bg-slate-950/40 px-4 py-3 text-sm text-slate-100 outline-none ring-0 transition focus:border-sky-300/60"
                    placeholder="e.g., France"
                    autoComplete="country-name"
                  />
                </div>

                {status.type === "error" ? (
                  <div className="rounded-xl border border-rose-300/25 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                    {status.message}
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={status.type === "submitting"}
                    className="inline-flex items-center rounded-lg border border-sky-300/45 bg-sky-300/15 px-4 py-2 text-sm font-medium text-sky-100 transition hover:border-sky-300/80 hover:bg-sky-300/25 disabled:opacity-60"
                  >
                    {status.type === "submitting" ? "Submitting..." : "Submit Order"}
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    className="inline-flex rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-300/40 hover:text-sky-100"
                  >
                    Cancel
                  </button>
                </div>
              </form>

              <p className="mt-5 text-xs text-slate-400">
                Support: mohamedbakou309@gmail.com
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

