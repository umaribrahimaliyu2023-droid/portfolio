"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContact } from "@/app/actions/contact";
import { limits, type ContactFormState } from "@/lib/contact";

const initialState: ContactFormState = { status: "idle" };

const labelClass = "font-display font-semibold";

function fieldClass(hasError: boolean): string {
  return `mt-2 block w-full border-2 bg-ink px-4 py-3 text-paper placeholder:text-paper/60 focus-visible:border-highlight ${
    hasError ? "border-alert" : "border-paper/50"
  }`;
}

/**
 * Contact form. Validation runs on the server (see lib/contact.ts), so it
 * works without JavaScript; this component adds pending, error and success
 * states and moves focus to whatever the visitor needs to deal with next.
 */
export default function ContactForm() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const successRef = useRef<HTMLDivElement>(null);
  const formErrorRef = useRef<HTMLParagraphElement>(null);

  const errors = state.status === "error" ? state.errors : {};
  const values =
    state.status === "error" ? state.values : { name: "", email: "", message: "" };

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
    } else if (state.status === "error") {
      const firstInvalid = (["name", "email", "message"] as const).find(
        (key) => state.errors[key],
      );
      if (firstInvalid) {
        document.getElementById(`contact-${firstInvalid}`)?.focus();
      } else {
        formErrorRef.current?.focus();
      }
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="border-2 border-highlight p-6 sm:p-8"
      >
        <p className="font-display text-2xl font-bold">Message sent</p>
        <p className="mt-2 text-paper/80">
          Thanks for writing. I&apos;ll reply within two working days.
        </p>
      </div>
    );
  }

  return (
    <form
      action={formAction}
      noValidate
      aria-label="Contact form"
      className="space-y-6"
    >
      {state.status === "error" && state.formError && (
        <p
          ref={formErrorRef}
          tabIndex={-1}
          role="alert"
          className="border-2 border-alert p-4 text-alert"
        >
          {state.formError}
        </p>
      )}

      <div>
        <label htmlFor="contact-name" className={labelClass}>
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          required
          maxLength={limits.nameMax}
          defaultValue={values.name}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          className={fieldClass(Boolean(errors.name))}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-2 text-alert">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-email" className={labelClass}>
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={limits.emailMax}
          defaultValue={values.email}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          className={fieldClass(Boolean(errors.email))}
        />
        {errors.email && (
          <p id="contact-email-error" className="mt-2 text-alert">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className={labelClass}>
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={6}
          required
          maxLength={limits.messageMax}
          defaultValue={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${fieldClass(Boolean(errors.message))} resize-y`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-2 text-alert">
            {errors.message}
          </p>
        )}
      </div>

      {/* Honeypot: hidden from people, tempting to bots. Leave it empty. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="bg-highlight px-6 py-3 font-display text-lg font-bold text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {pending ? "Sending message" : "Send message"}
      </button>
    </form>
  );
}
