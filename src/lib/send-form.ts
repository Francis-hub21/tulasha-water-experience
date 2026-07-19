// Lightweight form-to-email delivery via FormSubmit.co.
// No API key or environment variable required.
// First-ever submission triggers a one-time confirmation email
// from FormSubmit to karanjafrancis091@gmail.com — the owner
// must click the link inside once to activate delivery.
const RECIPIENT = "karanjafrancis091@gmail.com";
const ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT}`;

export type FormPayload = Record<string, string | number | undefined | null>;

export async function sendForm(subject: string, payload: FormPayload): Promise<void> {
  const body: Record<string, unknown> = {
    _subject: subject,
    _template: "table",
    _captcha: "false",
  };
  for (const [k, v] of Object.entries(payload)) {
    if (v === undefined || v === null || v === "") continue;
    body[k] = String(v);
  }
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Form send failed (${res.status})`);
}
