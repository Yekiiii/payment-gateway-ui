import { Transaction } from "@/types/payment";

interface TransactionDetailsProps {
  transaction: Transaction | null;
}

const formatAmount = (amount: number, currency: Transaction["currency"]): string =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amount);

export const TransactionDetails = ({ transaction }: TransactionDetailsProps) => {
  if (!transaction) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Details</h2>
        <p className="mt-2 text-sm text-slate-500">
          Select a transaction from the history to view details.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Details</h2>
      <dl className="mt-3 space-y-2 text-sm">
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Transaction ID</dt>
          <dd className="max-w-[65%] truncate text-right text-slate-900">{transaction.id}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Status</dt>
          <dd className="font-medium uppercase text-slate-900">{transaction.status}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Amount</dt>
          <dd className="text-slate-900">{formatAmount(transaction.amount, transaction.currency)}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Attempts</dt>
          <dd className="text-slate-900">{transaction.attempts} / 3</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Card</dt>
          <dd className="text-slate-900">{transaction.maskedCardNumber}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Name</dt>
          <dd className="text-slate-900">{transaction.cardholderName}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-slate-500">Expiry</dt>
          <dd className="text-slate-900">{transaction.expiry}</dd>
        </div>
        {transaction.failureReason && (
          <div className="flex justify-between gap-2">
            <dt className="text-slate-500">Reason</dt>
            <dd className="text-red-700">{transaction.failureReason}</dd>
          </div>
        )}
      </dl>
    </section>
  );
};
