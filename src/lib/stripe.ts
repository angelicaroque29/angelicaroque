import { agenteOffer } from "@/lib/agente-offer";

const STRIPE_API = "https://api.stripe.com/v1";

type CheckoutSession = {
  id: string;
  url: string | null;
  payment_status: "paid" | "unpaid" | "no_payment_required";
  metadata: Record<string, string> | null;
  customer_details: { email: string | null; name: string | null } | null;
};

function secretKey() {
  return process.env.STRIPE_SECRET_KEY?.trim() || null;
}

export function isStripeConfigured() {
  return secretKey() !== null;
}

async function stripeRequest<T>(path: string, init?: { method?: string; body?: URLSearchParams }) {
  const key = secretKey();
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set");

  const response = await fetch(`${STRIPE_API}${path}`, {
    method: init?.method ?? "GET",
    headers: {
      Authorization: `Bearer ${key}`,
      ...(init?.body ? { "Content-Type": "application/x-www-form-urlencoded" } : {}),
    },
    body: init?.body,
    cache: "no-store",
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(`Stripe ${response.status}: ${error?.error?.message ?? "request failed"}`);
  }

  return (await response.json()) as T;
}

export async function createAgenteCheckout(origin: string, locale: "es" | "en" = "es") {
  const body = new URLSearchParams({
    mode: "payment",
    locale,
    "line_items[0][quantity]": "1",
    success_url: `${origin}${agenteOffer.thanksPath}?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}${agenteOffer.path}`,
    allow_promotion_codes: "true",
    customer_creation: "always",
    "metadata[product]": agenteOffer.id,
    "payment_intent_data[description]": locale === "en" ? agenteOffer.nameEn : agenteOffer.name,
    "payment_intent_data[metadata][product]": agenteOffer.id,
  });

  const priceId = process.env.STRIPE_AGENTE_PRICE_ID?.trim();
  if (priceId) {
    body.set("line_items[0][price]", priceId);
  } else {
    body.set("line_items[0][price_data][currency]", agenteOffer.currency);
    body.set("line_items[0][price_data][unit_amount]", String(agenteOffer.salePriceCents));
    body.set("line_items[0][price_data][product_data][name]", locale === "en" ? agenteOffer.nameEn : agenteOffer.name);
    body.set(
      "line_items[0][price_data][product_data][description]",
      locale === "en" ? agenteOffer.descriptionEn : agenteOffer.description
    );
  }

  return stripeRequest<CheckoutSession>("/checkout/sessions", { method: "POST", body });
}

export async function getPaidAgenteSession(sessionId: string | undefined | null) {
  if (!sessionId || !/^cs_[A-Za-z0-9_]+$/.test(sessionId) || !isStripeConfigured()) return null;

  try {
    const session = await stripeRequest<CheckoutSession>(`/checkout/sessions/${sessionId}`);
    const paid = session.payment_status === "paid" && session.metadata?.product === agenteOffer.id;
    return paid ? session : null;
  } catch {
    return null;
  }
}
