import { Transaction } from "@/types/payment";

interface TransactionHistoryProps {
  transactions: Transaction[];
  selectedTransactionId: string | null;
  onSelect: (id: string) => void;
}

const formatAmount = (amount: number, currency: Transaction["currency"]): string =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency }).format(amount);

const formatTime = (iso: string): string =>
  new Date(iso).toLocaleString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

export const TransactionHistory = ({
  transactions,
  selectedTransactionId,
  onSelect,
}: TransactionHistoryProps) => (
  <section className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <h2 className="text-lg font-semibold text-slate-900">Transaction history</h2>

    {transactions.length === 0 ? (
      <p className="text-sm text-slate-500">No transactions yet.</p>
    ) : (
      <ul className="max-h-[520px] space-y-2 overflow-auto pr-1">
        {transactions.map((transaction) => (
          <li key={transaction.id}>
            <button
              type="button"
              onClick={() => onSelect(transaction.id)}
              className={`w-full rounded-lg border p-3 text-left transition ${
                selectedTransactionId === transaction.id
                  ? "border-blue-300 bg-blue-50/70"
                  : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              <p className="text-xs text-slate-500">{transaction.id}</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">
                  {formatAmount(transaction.amount, transaction.currency)}
                </p>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium uppercase text-slate-700">
                  {transaction.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{formatTime(transaction.timestamp)}</p>
            </button>
          </li>
        ))}
      </ul>
    )}
  </section>
);
