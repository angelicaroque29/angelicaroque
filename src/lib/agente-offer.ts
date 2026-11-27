export const agenteOffer = {
  id: "agente-editor-ia",
  name: "Agente Editor de Video con IA",
  nameEn: "AI Video Editing Agent",
  description:
    "Tú grabas, Claude edita. Agente editor de video para Mac y Windows, con panel visual, 31 animaciones, 11 sonidos y guía en español.",
  descriptionEn:
    "You record, Claude edits. A video editing agent for Mac and Windows, with a visual panel, 31 animations, 11 sounds, and a guide in Spanish.",
  regularPrice: 30,
  salePrice: 9.99,
  salePriceCents: 999,
  currency: "usd",
  saleLabel: "Black Friday",
  path: "/agente",
  thanksPath: "/agente/gracias",
  checkoutPath: "/api/agente/checkout",
  downloadPath: "/api/agente/descarga",
} as const;

export function formatUsd(value: number) {
  return `$${Number.isInteger(value) ? value : value.toFixed(2)}`;
}
