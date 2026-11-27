import type { Metadata } from "next";
import Link from "next/link";
import { AgenteShell } from "@/components/agente/sales-page";
import { agenteOffer } from "@/lib/agente-offer";
import { siteConfig } from "@/lib/site-config";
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
    <AgenteShell>
      <article className="ag-thanks">
        <p className="ag-kicker">Pago recibido</p>
        {session ? (
          <>
            <h1>Listo. El agente es tuyo.</h1>
            <p>
              {session.customer_details?.email
                ? `El pago quedó a nombre de ${session.customer_details.email}. `
                : null}
              Instálalo en tu computadora, abre el editor y escribe «Hola». La guía en español va dentro de
              la carpeta.
            </p>
            {downloadReady ? (
              <p>
                <a className="ag-buy" href={`${agenteOffer.downloadPath}?session_id=${sessionId}`}>
                  Descargar el agente
                  <span aria-hidden className="ag-buy__arrow">
                    →
                  </span>
                </a>
              </p>
            ) : (
              <p>
                El pago entró. Escríbeme y te envío la carpeta ahora, por{" "}
                <a href={siteConfig.instagramDmUrl}>Instagram</a> o a{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
              </p>
            )}
          </>
        ) : (
          <>
            <h1>{isStripeConfigured() ? "No encontré ese pago." : "El pago todavía no está conectado."}</h1>
            <p>
              Si acabas de pagar, espera un momento y recarga. Si no, vuelve a la página y usa el botón de
              compra, o escríbeme a <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
            <p>
              <Link className="ag-buy" href={agenteOffer.path}>
                Volver a la oferta
              </Link>
            </p>
          </>
        )}
      </article>
    </AgenteShell>
  );
}
