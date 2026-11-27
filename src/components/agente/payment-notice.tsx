"use client";

import { useSearchParams } from "next/navigation";
import { useLocale } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import { agenteCopy } from "./copy";

export function PaymentNotice() {
  const status = useSearchParams().get("pago");
  const { locale } = useLocale();
  const copy = agenteCopy[locale];
  if (status !== "pendiente" && status !== "error") return null;

  return (
    <div role="status" className="ag-notice">
      <p className="font-semibold">{status === "pendiente" ? copy.noticeSoon : copy.noticeError}</p>
      <p className="mt-1">
        {status === "pendiente" ? copy.noticeSoonLead : copy.noticeErrorLead} {copy.noticeWrite}{" "}
        <a href={siteConfig.instagramDmUrl} target="_blank" rel="noreferrer">
          Instagram
        </a>{" "}
        {copy.thanksOr} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> {copy.noticeSend}
      </p>
    </div>
  );
}
