"use client";

import { AppNavbar } from "@/components/AppNavbar";
import { TransactionDetails } from "@/components/TransactionDetails";
import { TransactionHistory } from "@/components/TransactionHistory";
import { usePaymentStore } from "@/store/paymentStore";

export default function HistoryPage() {
  const { transactions, selectedTransactionId, selectTransaction } = usePaymentStore();

  const selectedTransaction = transactions.find(
    (transaction) => transaction.id === selectedTransactionId,
  ) ?? null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-100 to-slate-200 text-slate-900">
      <AppNavbar />

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <header className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-900">Transaction History</h2>
          <p className="mt-2 text-sm text-slate-600">
            Review past attempts, outcomes, and payment details for every transaction.
          </p>
        </header>

        <section className="grid gap-4 lg:grid-cols-[1.2fr,1fr]">
          <TransactionHistory
            transactions={transactions}
            selectedTransactionId={selectedTransactionId}
            onSelect={selectTransaction}
          />
          <TransactionDetails transaction={selectedTransaction} />
        </section>
      </main>
    </div>
  );
}
