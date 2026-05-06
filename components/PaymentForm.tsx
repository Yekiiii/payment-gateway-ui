"use client";

import { CardType, PaymentFormValues } from "@/types/payment";
import { CardInput } from "@/components/CardInput";

interface PaymentFormProps {
  values: PaymentFormValues;
  errors: Record<keyof PaymentFormValues, string>;
  touched: Record<keyof PaymentFormValues, boolean>;
  cardType: CardType;
  disabled: boolean;
  valid: boolean;
  onChange: (field: keyof PaymentFormValues, value: string) => void;
  onBlur: (field: keyof PaymentFormValues) => void;
  onSubmit: () => void;
}

export const PaymentForm = ({
  values,
  errors,
  touched,
  cardType,
  disabled,
  valid,
  onChange,
  onBlur,
  onSubmit,
}: PaymentFormProps) => (
  <form
    className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    onSubmit={(event) => {
      event.preventDefault();
      onSubmit();
    }}
  >
    <h3 className="text-lg font-semibold text-slate-900">Card details</h3>

    <div className="space-y-2">
      <label htmlFor="cardholderName" className="text-sm font-medium text-slate-700">
        Cardholder name
      </label>
      <input
        id="cardholderName"
        value={values.cardholderName}
        onChange={(event) => onChange("cardholderName", event.target.value)}
        onBlur={() => onBlur("cardholderName")}
        autoComplete="cc-name"
        placeholder="Jane Doe"
        aria-invalid={Boolean(touched.cardholderName && errors.cardholderName)}
        aria-describedby="cardholderName-error"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-blue-200 transition focus:border-blue-500 focus:ring-4"
      />
      <p id="cardholderName-error" className="min-h-5 text-xs text-red-600">
        {touched.cardholderName ? errors.cardholderName : ""}
      </p>
    </div>

    <CardInput
      value={values.cardNumber}
      onChange={(value) => onChange("cardNumber", value)}
      onBlur={() => onBlur("cardNumber")}
      cardType={cardType}
      error={touched.cardNumber ? errors.cardNumber : ""}
      describedBy="cardNumber-error"
    />

    <div className="grid gap-4 sm:grid-cols-2">
      <div className="space-y-2">
        <label htmlFor="expiry" className="text-sm font-medium text-slate-700">
          Expiry (MM/YY)
        </label>
        <input
          id="expiry"
          value={values.expiry}
          onChange={(event) => onChange("expiry", event.target.value)}
          onBlur={() => onBlur("expiry")}
          inputMode="numeric"
          autoComplete="cc-exp"
          placeholder="07/30"
          maxLength={5}
          aria-invalid={Boolean(touched.expiry && errors.expiry)}
          aria-describedby="expiry-error"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-blue-200 transition focus:border-blue-500 focus:ring-4"
        />
        <p id="expiry-error" className="min-h-5 text-xs text-red-600">
          {touched.expiry ? errors.expiry : ""}
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="cvv" className="text-sm font-medium text-slate-700">
          CVV
        </label>
        <input
          id="cvv"
          value={values.cvv}
          onChange={(event) => onChange("cvv", event.target.value)}
          onBlur={() => onBlur("cvv")}
          inputMode="numeric"
          autoComplete="cc-csc"
          placeholder={cardType === "amex" ? "1234" : "123"}
          maxLength={4}
          aria-invalid={Boolean(touched.cvv && errors.cvv)}
          aria-describedby="cvv-error"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-blue-200 transition focus:border-blue-500 focus:ring-4"
        />
        <p id="cvv-error" className="min-h-5 text-xs text-red-600">
          {touched.cvv ? errors.cvv : ""}
        </p>
      </div>
    </div>

    <div className="grid gap-4 sm:grid-cols-[2fr,1fr]">
      <div className="space-y-2">
        <label htmlFor="amount" className="text-sm font-medium text-slate-700">
          Amount
        </label>
        <input
          id="amount"
          value={values.amount}
          onChange={(event) => onChange("amount", event.target.value)}
          onBlur={() => onBlur("amount")}
          inputMode="decimal"
          placeholder="499.99"
          aria-invalid={Boolean(touched.amount && errors.amount)}
          aria-describedby="amount-error"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-blue-200 transition focus:border-blue-500 focus:ring-4"
        />
        <p id="amount-error" className="min-h-5 text-xs text-red-600">
          {touched.amount ? errors.amount : ""}
        </p>
      </div>

      <div className="space-y-2">
        <label htmlFor="currency" className="text-sm font-medium text-slate-700">
          Currency
        </label>
        <select
          id="currency"
          value={values.currency}
          onChange={(event) => onChange("currency", event.target.value)}
          onBlur={() => onBlur("currency")}
          aria-invalid={Boolean(touched.currency && errors.currency)}
          aria-describedby="currency-error"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none ring-blue-200 transition focus:border-blue-500 focus:ring-4"
        >
          <option value="USD">USD</option>
          <option value="INR">INR</option>
        </select>
        <p id="currency-error" className="min-h-5 text-xs text-red-600">
          {touched.currency ? errors.currency : ""}
        </p>
      </div>
    </div>

    <button
      type="submit"
      disabled={disabled || !valid}
      className="w-full rounded-lg bg-blue-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition enabled:hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-slate-300"
    >
      {disabled ? "Processing..." : "Pay now"}
    </button>
  </form>
);
