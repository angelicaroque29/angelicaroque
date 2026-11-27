"use client";

import { useSearchParams } from "next/navigation";
import { siteConfig } from "@/lib/site-config";

export function PaymentNotice() {
  const status = useSearchParams().get("pago");
  if (status !== "pendiente" && status !== "error") return null;

  return (
    <div role="status" className="ag-notice">
      <p className="font-semibold">
        {status === "pendiente" ? "El pago en línea se activa muy pronto." : "No pudimos abrir el pago."}
      </p>
      <p className="mt-1">
        {status === "pendiente" ? "Mientras tanto, " : "Inténtalo de nuevo o "}
        escríbeme por{" "}
        <a href={siteConfig.instagramDmUrl} target="_blank" rel="noreferrer">
          Instagram
        </a>{" "}
        o a <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> y te lo envío.
      </p>
    </div>
  );
}
