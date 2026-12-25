/**
 * Registers interest in planned briefings.
 *
 * The API only forwards the address to a webhook. It does not create a subscription, send a
 * confirmation, or send an issue, so this reports exactly which briefings were accepted and
 * the wording below never says "subscribed".
 */

export interface InterestResult {
  /** Slugs the API accepted. */
  registered: string[];
  /** Slugs the API refused or that never reached it. */
  failed: string[];
  /** False when the API ran without a webhook (local and preview), so nothing was recorded. */
  recorded: boolean;
  /** First error shown to the visitor, when anything failed. */
  error?: string;
}

const GENERIC_ERROR = "Something went wrong. Please try again.";

export async function registerInterest(input: {
  email: string;
  slugs: readonly string[];
  sourceContext: string;
  botField?: string;
}): Promise<InterestResult> {
  const result: InterestResult = { registered: [], failed: [], recorded: true };

  for (const slug of input.slugs) {
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: input.email,
          newsletterSlug: slug,
          sourceContext: input.sourceContext,
          botField: input.botField,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        delivered?: boolean;
      };
      if (!res.ok) {
        result.failed.push(slug);
        result.error ??= data.error || GENERIC_ERROR;
        continue;
      }
      result.registered.push(slug);
      if (data.delivered === false) result.recorded = false;
    } catch {
      result.failed.push(slug);
      result.error ??= GENERIC_ERROR;
    }
  }

  return result;
}

/** Success copy that matches what the sign-up did. */
export function interestMessage(
  result: InterestResult,
  nameOf: (slug: string) => string,
): { title: string; body: string } {
  const names = result.registered.map(nameOf).join(", ");

  if (!result.recorded) {
    return {
      title: "Test mode: nothing was recorded.",
      body: `This copy of the site is not connected to our sign-up list, so your interest in ${names} was not saved.`,
    };
  }

  const missed = result.failed.length
    ? ` We could not register ${result.failed.map(nameOf).join(", ")}. Please try again later.`
    : "";

  return {
    title: "Your interest is registered.",
    body: `We have your email for ${names}. Regular issues have not started yet, so nothing will arrive on a schedule for now.${missed}`,
  };
}
