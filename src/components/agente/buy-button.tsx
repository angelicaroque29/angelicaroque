import { agenteOffer, formatUsd } from "@/lib/agente-offer";

type BuyButtonProps = {
  label?: string;
  tone?: "dark" | "lime";
  className?: string;
};

export function BuyButton({ label, tone = "dark", className = "" }: BuyButtonProps) {
  return (
    <form action={agenteOffer.checkoutPath} method="post" className={className}>
      <button type="submit" className={`ag-buy ag-buy--${tone}`}>
        {label ?? `Quiero mi agente por ${formatUsd(agenteOffer.salePrice)}`}
        <span aria-hidden className="ag-buy__arrow">
          →
        </span>
      </button>
    </form>
  );
}
