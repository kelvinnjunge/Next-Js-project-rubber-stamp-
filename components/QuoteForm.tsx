"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function QuoteForm({ presetProduct }: { presetProduct?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      product: String(formData.get("product") || ""),
      quantity: String(formData.get("quantity") || ""),
      message: String(formData.get("message") || ""),
      // honeypot field — real users never fill this in
      company_website: String(formData.get("company_website") || ""),
    };

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data?.error || "Something went wrong. Please try again or message us on WhatsApp.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMsg("We couldn't send your request. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-success/30 bg-success/10 p-6 text-center"
      >
        <p className="font-display text-lg font-700 text-success">Request received!</p>
        <p className="mt-2 text-sm text-charcoal">
          Thanks — we&apos;ve got your details and will respond shortly by phone, email, or WhatsApp.
          For the fastest reply, message us directly on WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot field — hidden from real users, visible to bots */}
      <div className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company_website">Leave this field blank</label>
        <input
          type="text"
          id="company_website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-charcoal">
            Full name <span className="text-stamp-red">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-ink-navy"
            placeholder="Jane Wanjiru"
          />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-charcoal">
            Phone number <span className="text-stamp-red">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            autoComplete="tel"
            className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-ink-navy"
            placeholder="07XX XXX XXX"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-charcoal">
          Email (optional)
        </label>
        <input
          id="email"
          name="email"
          type="email"
          maxLength={160}
          autoComplete="email"
          className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-ink-navy"
          placeholder="jane@email.com"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="product" className="mb-1.5 block text-sm font-medium text-charcoal">
            What do you need? <span className="text-stamp-red">*</span>
          </label>
          <select
            id="product"
            name="product"
            required
            defaultValue={presetProduct || ""}
            className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-ink-navy"
          >
            <option value="" disabled>
              Select a product
            </option>
            <option value="Plain Text Rubber Stamp">Plain Text Rubber Stamp</option>
            <option value="Self-Inking Dater Stamp">Self-Inking Dater Stamp</option>
            <option value="Heavy-Duty Stamp">Heavy-Duty Stamp</option>
            <option value="Time & Dater Stamp">Time & Dater Stamp</option>
            <option value="Pocket Rubber Stamp">Pocket Rubber Stamp</option>
            <option value="Custom Die Plate Date Stamp">Custom Die Plate Date Stamp</option>
            <option value="Desktop Company Seal">Desktop Company Seal</option>
            <option value="Pocket Company Seal">Pocket Company Seal</option>
            <option value="Not sure / multiple items">Not sure / multiple items</option>
          </select>
        </div>
        <div>
          <label htmlFor="quantity" className="mb-1.5 block text-sm font-medium text-charcoal">
            Quantity
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            maxLength={20}
            className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-ink-navy"
            placeholder="e.g. 1"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-charcoal">
          Tell us what to print (company name, text, logo notes)
        </label>
        <textarea
          id="message"
          name="message"
          maxLength={1000}
          rows={4}
          className="w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none focus:border-ink-navy"
          placeholder="e.g. Company name, address, phone number for a plain text stamp..."
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-medium text-stamp-red">
          {errorMsg}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-ink-navy px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink-navy-dark disabled:opacity-60"
      >
        {status === "submitting" ? "Sending..." : "Request a quote"}
      </button>

      <p className="text-center text-xs text-slate">
        We typically reply within minutes during business hours. Need it faster? Use the WhatsApp button instead.
      </p>
    </form>
  );
}
