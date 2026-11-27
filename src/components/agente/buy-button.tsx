"use client";

import { agenteOffer, formatUsd } from "@/lib/agente-offer";
import { useLocale } from "@/lib/i18n/context";
import { agenteCopy } from "./copy";

type BuyButtonProps = {
  label?: string;
  tone?: "dark" | "lime";
  className?: string;
};

export function BuyButton({ label, tone = "dark", className = "" }: BuyButtonProps) {
  const { locale } = useLocale();
  const copy = agenteCopy[locale];
  const text = label ?? `${copy.buy} ${formatUsd(agenteOffer.salePrice)}`;

  return (
    <form action={agenteOffer.checkoutPath} method="post" className={className}>
      <input type="hidden" name="locale" value={locale} />
      <button type="submit" className={`ag-buy ag-buy--${tone}`}>
        {text}
        <span aria-hidden className="ag-buy__arrow">
          →
        </span>
      </button>
    </form>
  );
}
