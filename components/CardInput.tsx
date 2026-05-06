import { CardType } from "@/types/payment";

interface CardInputProps {
  value: string;
  error: string;
  describedBy: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  cardType: CardType;
}

const cardTypeLabel: Record<CardType, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "Amex",
  unknown: "Unknown",
};

export const CardInput = ({
  value,
  error,
  describedBy,
  onChange,
  onBlur,
  cardType,
}: CardInputProps) => (
  <div className="space-y-2">
    <label htmlFor="cardNumber" className="text-sm font-medium text-slate-700">
      Card number
    </label>
    <div className="flex items-center gap-3">
      <input
        id="cardNumber"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        inputMode="numeric"
        autoComplete="cc-number"
        placeholder="4242 4242 4242 4242"
        maxLength={19}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-blue-200 transition focus:border-blue-500 focus:ring-4"
      />
      {cardType !== "unknown" && (
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
          {cardTypeLabel[cardType]}
        </span>
      )}
    </div>
    <p id={describedBy} className="min-h-5 text-xs text-red-600">
      {error}
    </p>
  </div>
);
