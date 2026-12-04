/**
 * Contact form types and validation.
 *
 * Shared by the server action (which enforces the rules) and the form
 * component (which only needs the types and limits). Keep the limits here in
 * sync with the CHECK constraints in supabase/contact_messages.sql.
 */

export const limits = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  messageMin: 10,
  messageMax: 2000,
} as const;

export type ContactValues = {
  name: string;
  email: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export type ContactFormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      errors: ContactErrors;
      /** What the visitor typed, so the form can be refilled. */
      values: ContactValues;
      /** Set when the problem is not with a field, such as a storage failure. */
      formError?: string;
    };

export type ValidationResult =
  | { ok: true; data: ContactValues }
  | { ok: false; errors: ContactErrors };

// Deliberately simple: one @, something on each side, a dot in the domain.
// The only real proof an address works is replying to it.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact(input: ContactValues): ValidationResult {
  const data: ContactValues = {
    name: input.name.trim(),
    email: input.email.trim(),
    message: input.message.trim(),
  };
  const errors: ContactErrors = {};

  if (data.name.length < limits.nameMin) {
    errors.name = `Enter your name (at least ${limits.nameMin} characters).`;
  } else if (data.name.length > limits.nameMax) {
    errors.name = `Keep your name under ${limits.nameMax} characters.`;
  }

  if (!EMAIL_PATTERN.test(data.email) || data.email.length > limits.emailMax) {
    errors.email = "Enter a valid email address, like name@example.com.";
  }

  if (data.message.length < limits.messageMin) {
    errors.message = `Write a message of at least ${limits.messageMin} characters.`;
  } else if (data.message.length > limits.messageMax) {
    errors.message = `Keep your message under ${limits.messageMax} characters.`;
  }

  return Object.keys(errors).length > 0
    ? { ok: false, errors }
    : { ok: true, data };
}
