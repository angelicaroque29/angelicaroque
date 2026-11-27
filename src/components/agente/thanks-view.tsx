"use client";

import Link from "next/link";
import { AgenteShell } from "@/components/agente/sales-page";
import { agenteOffer } from "@/lib/agente-offer";
import { useLocale } from "@/lib/i18n/context";
import { siteConfig } from "@/lib/site-config";
import { agenteCopy } from "./copy";

type ThanksViewProps = {
  paid: boolean;
  email: string | null;
  downloadHref: string | null;
  stripeReady: boolean;
};

export function ThanksView({ paid, email, downloadHref, stripeReady }: ThanksViewProps) {
  const { locale } = useLocale();
  const copy = agenteCopy[locale];

  return (
    <AgenteShell>
      <article className="ag-thanks">
        <p className="ag-kicker">{copy.thanksKicker}</p>
        {paid ? (
          <>
            <h1>{copy.thanksTitle}</h1>
            <p>
              {email ? `${copy.thanksPaid} ${email}. ` : null}
              {copy.thanksInstall}
            </p>
            {downloadHref ? (
              <p>
                <a className="ag-buy" href={downloadHref}>
                  {copy.thanksDownload}
                  <span aria-hidden className="ag-buy__arrow">
                    →
                  </span>
                </a>
              </p>
            ) : (
              <p>
                {copy.thanksManual} <a href={siteConfig.instagramDmUrl}>Instagram</a> {copy.thanksOr}{" "}
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
              </p>
            )}
          </>
        ) : (
          <>
            <h1>{stripeReady ? copy.thanksMissing : copy.thanksUnconfigured}</h1>
            <p>
              {copy.thanksRetry} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
            </p>
            <p>
              <Link className="ag-buy" href={agenteOffer.path}>
                {copy.thanksBack}
              </Link>
            </p>
          </>
        )}
      </article>
    </AgenteShell>
  );
}
