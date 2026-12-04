"use server";

import {
  validateContact,
  type ContactFormState,
  type ContactValues,
} from "@/lib/contact";
import { profile } from "@/lib/content";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/**
 * Stores a contact form submission in Supabase.
 *
 * Talks to Supabase's REST API with fetch, so no extra package is needed.
 * Needs SUPABASE_URL and SUPABASE_ANON_KEY on the server; see .env.example.
 */
export async function submitContact(
  _previous: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  // Honeypot: real visitors never see or fill this field. Bots usually do.
  // Report success without storing anything so they learn nothing.
  if (text(formData, "website").trim() !== "") {
    return { status: "success" };
  }

  const values: ContactValues = {
    name: text(formData, "name"),
    email: text(formData, "email"),
    message: text(formData, "message"),
  };

  const result = validateContact(values);
  if (!result.ok) {
    return { status: "error", errors: result.errors, values };
  }

  const failure: ContactFormState = {
    status: "error",
    errors: {},
    values,
    formError: `Your message didn't send. Try again, or email me at ${profile.email}.`,
  };

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error(
      "Contact form: SUPABASE_URL and SUPABASE_ANON_KEY are not set.",
    );
    return failure;
  }

  try {
    const headers: Record<string, string> = {
      apikey: key,
      "Content-Type": "application/json",
      // Skip returning the row: the key is insert-only and cannot read it.
      Prefer: "return=minimal",
    };
    // Legacy anon keys are JWTs and are sent as a bearer token too. The newer
    // "publishable" keys are not JWTs and go in the apikey header only.
    if (key.startsWith("eyJ")) {
      headers.Authorization = `Bearer ${key}`;
    }

    const response = await fetch(
      `${url.replace(/\/+$/, "")}/rest/v1/contact_messages`,
      {
        method: "POST",
        headers,
        body: JSON.stringify(result.data),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      console.error(
        "Contact form: Supabase rejected the insert",
        response.status,
        await response.text(),
      );
      return failure;
    }
  } catch (error) {
    console.error("Contact form: could not reach Supabase", error);
    return failure;
  }

  return { status: "success" };
}
