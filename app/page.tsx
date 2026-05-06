"use client";

import { useMemo, useRef } from "react";
import { AppNavbar } from "@/components/AppNavbar";
import { CardPreview } from "@/components/CardPreview";
import { PaymentForm } from "@/components/PaymentForm";
import { StatusScreen } from "@/components/StatusScreen";
import { usePaymentForm } from "@/hooks/usePaymentForm";
import { usePaymentStore } from "@/store/paymentStore";
import { PaymentPayload } from "@/types/payment";
import { detectCardType, maskCardNumber } from "@/utils/card";
import { processPayment } from "@/utils/paymentApi";

export default function Home() {
  const formRef = useRef<HTMLDivElement>(null);
  const {
    values,
    touched,
    errors,
    valid,
    handleTextChange,
    handleBlur,
    resetForm,
  } = usePaymentForm();

  const {
    paymentStatus,
    currentTransactionId,
    transactions,
    startTransactionAttempt,
    markTransactionSuccess,
    markTransactionFailed,
    resetToIdle,
  } = usePaymentStore();

  const cardType = useMemo(() => detectCardType(values.cardNumber), [values.cardNumber]);

  const currentTransaction = transactions.find(
    (transaction) => transaction.id === currentTransactionId,
  ) ?? null;

  const runPayment = async (transactionId?: string) => {
    if (!valid || paymentStatus === "processing") {
      return;
    }

    const id = transactionId ?? crypto.randomUUID();
    startTransactionAttempt({
      id,
      amount: Number(values.amount),
      currency: values.currency,
      cardholderName: values.cardholderName.trim(),
      maskedCardNumber: maskCardNumber(values.cardNumber),
      expiry: values.expiry,
      cardType,
    });

    await new Promise((resolve) => setTimeout(resolve, 2000));

    const payload: PaymentPayload = {
      transactionId: id,
      cardholderName: values.cardholderName.trim(),
      cardNumber: values.cardNumber.replace(/\s/g, ""),
      expiry: values.expiry,
      cvv: values.cvv,
      amount: Number(values.amount),
      currency: values.currency,
      cardType,
    };

    const result = await processPayment(payload);
    if (!result.ok) {
      const status = result.type === "timeout" ? "timeout" : "failed";
      markTransactionFailed(id, result.message, status);
      return;
    }

    if (result.data.outcome === "success") {
      markTransactionSuccess(id);
      return;
    }

    const status = result.data.outcome === "timeout" ? "timeout" : "failed";
    const reason =
      result.data.outcome === "failed"
        ? result.data.reason
        : "The gateway took too long to respond.";
    markTransactionFailed(id, reason, status);
  };

  const handleRetry = async () => {
    if (!currentTransaction || currentTransaction.attempts >= 3) {
      return;
    }
    await runPayment(currentTransaction.id);
  };

  const handleNewPayment = () => {
    resetToIdle();
    resetForm();
    formRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200 text-slate-900">
      <AppNavbar />

      <main className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1.1fr,1fr] lg:px-10">
        <section className="rounded-2xl border border-white/70 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-6">
          <h2 className="text-2xl font-semibold text-slate-900">Checkout</h2>
          <p className="mt-2 text-sm text-slate-600">
            Enter card details and complete payment with retry and timeout handling.
          </p>

          <div ref={formRef} tabIndex={-1} className="mt-6 space-y-4 outline-none">
            <PaymentForm
              values={values}
              errors={errors}
              touched={touched}
              valid={valid}
              cardType={cardType}
              disabled={paymentStatus === "processing"}
              onChange={handleTextChange}
              onBlur={handleBlur}
              onSubmit={() => {
                void runPayment();
              }}
            />
          </div>
        </section>

        <section className="space-y-4">
          <CardPreview
            cardholderName={values.cardholderName}
            cardNumber={values.cardNumber}
            expiry={values.expiry}
          />
          <StatusScreen
            status={paymentStatus}
            transaction={currentTransaction}
            onRetry={() => {
              void handleRetry();
            }}
            onNewPayment={handleNewPayment}
          />

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-600">Total transactions</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">{transactions.length}</p>
            <p className="mt-2 text-xs text-slate-500">
              View complete records on the History page.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
