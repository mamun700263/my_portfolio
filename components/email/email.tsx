"use client";

import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  message: "",
  subject: "",
  company: "",
};

const fieldClass =
  "min-h-12 rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--accent)]";

export default function EmailForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus(`Error: ${data.error || "Unable to send your message."}`);
        return;
      }

      setStatus("Message sent successfully!");
      setForm(initialForm);
    } catch (error) {
      setStatus(
        error instanceof Error
          ? `Error: ${error.message}`
          : "Error: Unable to send your message.",
      );
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <label className="flex flex-col gap-2 text-xs font-medium text-[var(--muted)]">
        Your name
        <input
          type="text"
          name="name"
          autoComplete="name"
          placeholder="Ada Lovelace"
          required
          value={form.name}
          onChange={handleChange}
          className={fieldClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-xs font-medium text-[var(--muted)]">
        Email address
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          value={form.email}
          onChange={handleChange}
          className={fieldClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-xs font-medium text-[var(--muted)]">
        Subject
        <input
          type="text"
          name="subject"
          placeholder="What would you like to discuss?"
          required
          value={form.subject}
          onChange={handleChange}
          className={fieldClass}
        />
      </label>

      <label className="flex flex-col gap-2 text-xs font-medium text-[var(--muted)]">
        Message
        <textarea
          name="message"
          placeholder="A little context goes a long way..."
          required
          value={form.message}
          onChange={handleChange}
          className={`${fieldClass} min-h-32 resize-y py-3`}
        />
      </label>

      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        onChange={handleChange}
      />
      <button
        type="submit"
        disabled={status === "Sending..."}
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--accent)] px-6 text-sm font-semibold text-[var(--background)] transition-colors hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "Sending..." ? "Sending..." : "Send message"}
      </button>
      {status && (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm ${
            status.startsWith("Error:")
              ? "text-red-400"
              : status === "Message sent successfully!"
                ? "text-[var(--success)]"
                : "text-[var(--muted)]"
          }`}
        >
          {status}
        </p>
      )}
    </form>
  );
}
