import { agenteOffer } from "@/lib/agente-offer";
import { getPaidAgenteSession } from "@/lib/stripe";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const session = await getPaidAgenteSession(url.searchParams.get("session_id"));
  const downloadUrl = process.env.AGENTE_DOWNLOAD_URL?.trim();

  if (!session || !downloadUrl) {
    return Response.redirect(`${url.origin}${agenteOffer.path}`, 303);
  }

  return Response.redirect(downloadUrl, 302);
}
