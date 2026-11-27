import type { Metadata } from "next";
import { ThanksView } from "@/components/agente/thanks-view";
import { agenteOffer } from "@/lib/agente-offer";
import { getPaidAgenteSession, isStripeConfigured } from "@/lib/stripe";

export const metadata: Metadata = {
  title: { absolute: "Tu agente está listo | Angélica Roque" },
  robots: { index: false, follow: false },
};

export default async function GraciasPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  const session = await getPaidAgenteSession(sessionId);
  const downloadReady = Boolean(session && process.env.AGENTE_DOWNLOAD_URL?.trim());

  return (
    <ThanksView
      paid={Boolean(session)}
      email={session?.customer_details?.email ?? null}
      downloadHref={downloadReady ? `${agenteOffer.downloadPath}?session_id=${sessionId}` : null}
      stripeReady={isStripeConfigured()}
    />
  );
}
