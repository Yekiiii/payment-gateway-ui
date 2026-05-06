interface CardPreviewProps {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
}

const fallbackNumber = "**** **** **** ****";
const fallbackName = "CARDHOLDER NAME";
const fallbackExpiry = "MM/YY";

export const CardPreview = ({ cardholderName, cardNumber, expiry }: CardPreviewProps) => (
  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 via-blue-700 to-cyan-600 p-6 text-white shadow-lg">
    <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-white/10" />
    <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-black/10" />
    <p className="relative text-xs uppercase tracking-[0.2em] text-blue-100">Payment card</p>
    <p className="relative mt-8 font-mono text-xl tracking-[0.2em]">
      {cardNumber || fallbackNumber}
    </p>
    <div className="relative mt-8 flex items-end justify-between">
      <div>
        <p className="text-[10px] uppercase text-blue-100">Cardholder</p>
        <p className="text-sm font-semibold uppercase">
          {cardholderName || fallbackName}
        </p>
      </div>
      <div>
        <p className="text-[10px] uppercase text-blue-100">Expiry</p>
        <p className="text-sm font-semibold">{expiry || fallbackExpiry}</p>
      </div>
    </div>
  </div>
);
