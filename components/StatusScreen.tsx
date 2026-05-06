"use client";

import { useEffect, useRef } from "react";
import { PaymentStatus, Transaction } from "@/types/payment";

interface StatusScreenProps {
  status: PaymentStatus;
  transaction: Transaction | null;
  onRetry: () => void;
  onNewPayment: () => void;
}

export const StatusScreen = ({
  status,
  transaction,
  onRetry,
  onNewPayment,
}: StatusScreenProps) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status !== "idle") {
      headingRef.current?.focus();
    }
  }, [status]);

  if (status === "idle" || !transaction) {
    return null;
  }

  if (status === "processing") {
    return (
      <section className="rounded-xl border border-blue-100 bg-white p-6 shadow-sm">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-lg font-semibold text-blue-800 outline-none"
        >
          Processing payment...
        </h2>
        <p className="mt-2 text-sm text-blue-700">
          Please wait while we contact the payment gateway.
        </p>
        <p className="mt-2 text-xs text-blue-700">Attempt {transaction.attempts} of 3</p>
      </section>
    );
  }

  if (status === "success") {
    return (
      <section className="rounded-xl border border-emerald-100 bg-white p-6 shadow-sm">
        <h2
          ref={headingRef}
          tabIndex={-1}
          className="text-lg font-semibold text-emerald-800 outline-none"
        >
          Payment successful
        </h2>
        <p className="mt-2 text-sm text-emerald-700">
          Transaction {transaction.id} completed successfully.
        </p>
        <button
          type="button"
          onClick={onNewPayment}
          className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-800"
        >
          Make another payment
        </button>
      </section>
    );
  }

  const retryAvailable = transaction.attempts < 3;
  const isTimeout = status === "timeout";
  const title = isTimeout ? "Payment timed out" : "Payment failed";
  const message = transaction.failureReason
    ? transaction.failureReason
    : "We couldn't complete your payment.";

  return (
    <section className="rounded-xl border border-red-100 bg-white p-6 shadow-sm">
      <h2 ref={headingRef} tabIndex={-1} className="text-lg font-semibold text-red-800 outline-none">
        {title}
      </h2>
      <p className="mt-2 text-sm text-red-700">{message}</p>
      <p className="mt-2 text-xs text-red-700">Attempt {transaction.attempts} of 3</p>

      {retryAvailable ? (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-lg bg-red-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-800"
        >
          Retry payment
        </button>
      ) : (
        <p className="mt-4 text-sm font-medium text-red-800">
          Maximum retries reached. Start a new payment to continue.
        </p>
      )}
    </section>
  );
};
