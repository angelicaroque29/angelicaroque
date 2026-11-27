import type { Metadata } from "next";
import { SalesPage } from "@/components/agente/sales-page";
import { agenteOffer, formatUsd } from "@/lib/agente-offer";

const title = "Tú grabas. Claude edita. | Angélica Roque";
const description = `Agente editor de video con tu estilo, para Mac y Windows. ${formatUsd(agenteOffer.salePrice)} en Black Friday, precio regular ${formatUsd(agenteOffer.regularPrice)}. Pago único.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  openGraph: {
    title: "Tú grabas. Claude edita.",
    description,
    locale: "es_US",
    images: [{ url: "/agente/panel.webp", width: 1012, height: 700, alt: "Panel del agente editor de video." }],
  },
};

export default function AgentePage() {
  return <SalesPage />;
}
