import { agenteOffer } from "@/lib/agente-offer";
import { createAgenteCheckout, isStripeConfigured } from "@/lib/stripe";

export async function POST(request: Request) {
  const origin = new URL(request.url).origin;
  const form = await request.formData().catch(() => null);
  const locale = form?.get("locale") === "en" ? "en" : "es";

  if (!isStripeConfigured()) {
    return Response.redirect(`${origin}${agenteOffer.path}?pago=pendiente#comprar`, 303);
  }

  try {
    const session = await createAgenteCheckout(origin, locale);
    if (!session.url) throw new Error("Stripe returned no checkout URL");
    return Response.redirect(session.url, 303);
  } catch (error) {
    console.error("[agente/checkout]", error);
    return Response.redirect(`${origin}${agenteOffer.path}?pago=error#comprar`, 303);
  }
}
