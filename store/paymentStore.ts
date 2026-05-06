"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { PaymentStatus, Transaction } from "@/types/payment";

interface StartTransactionInput {
  id: string;
  amount: number;
  currency: Transaction["currency"];
  cardholderName: string;
  maskedCardNumber: string;
  expiry: string;
  cardType: Transaction["cardType"];
}

interface PaymentStore {
  paymentStatus: PaymentStatus;
  currentTransactionId: string | null;
  selectedTransactionId: string | null;
  transactions: Transaction[];
  startTransactionAttempt: (input: StartTransactionInput) => void;
  markTransactionSuccess: (id: string) => void;
  markTransactionFailed: (id: string, reason: string, status: "failed" | "timeout") => void;
  selectTransaction: (id: string) => void;
  resetToIdle: () => void;
}

const updateTransaction = (
  transactions: Transaction[],
  id: string,
  updater: (transaction: Transaction) => Transaction,
): Transaction[] =>
  transactions.map((transaction) =>
    transaction.id === id ? updater(transaction) : transaction,
  );

export const usePaymentStore = create<PaymentStore>()(
  persist(
    (set, get) => ({
      paymentStatus: "idle",
      currentTransactionId: null,
      selectedTransactionId: null,
      transactions: [],

      startTransactionAttempt: (input) =>
        set((state) => {
          const existing = state.transactions.find(
            (transaction) => transaction.id === input.id,
          );
          const timestamp = new Date().toISOString();

          if (!existing) {
            const newTransaction: Transaction = {
              id: input.id,
              amount: input.amount,
              currency: input.currency,
              status: "processing",
              timestamp,
              attempts: 1,
              cardholderName: input.cardholderName,
              maskedCardNumber: input.maskedCardNumber,
              expiry: input.expiry,
              cardType: input.cardType,
            };

            return {
              paymentStatus: "processing",
              currentTransactionId: input.id,
              selectedTransactionId: input.id,
              transactions: [newTransaction, ...state.transactions],
            };
          }

          return {
            paymentStatus: "processing",
            currentTransactionId: input.id,
            selectedTransactionId: input.id,
            transactions: updateTransaction(state.transactions, input.id, (transaction) => ({
              ...transaction,
              status: "processing",
              timestamp,
              attempts: transaction.attempts + 1,
              failureReason: undefined,
            })),
          };
        }),

      markTransactionSuccess: (id) =>
        set((state) => ({
          paymentStatus: "success",
          currentTransactionId: id,
          selectedTransactionId: id,
          transactions: updateTransaction(state.transactions, id, (transaction) => ({
            ...transaction,
            status: "success",
            timestamp: new Date().toISOString(),
            failureReason: undefined,
          })),
        })),

      markTransactionFailed: (id, reason, status) =>
        set((state) => ({
          paymentStatus: status,
          currentTransactionId: id,
          selectedTransactionId: id,
          transactions: updateTransaction(state.transactions, id, (transaction) => ({
            ...transaction,
            status,
            timestamp: new Date().toISOString(),
            failureReason: reason,
          })),
        })),

      selectTransaction: (id) => set({ selectedTransactionId: id }),

      resetToIdle: () => {
        const { currentTransactionId, transactions } = get();
        const currentTransaction = transactions.find(
          (transaction) => transaction.id === currentTransactionId,
        );

        if (!currentTransaction) {
          set({ paymentStatus: "idle", currentTransactionId: null });
          return;
        }

        if (currentTransaction.status === "success") {
          set({ paymentStatus: "idle", currentTransactionId: null });
          return;
        }

        if (currentTransaction.attempts >= 3) {
          set({ paymentStatus: "failed", currentTransactionId });
          return;
        }

        set({ paymentStatus: "idle" });
      },
    }),
    {
      name: "payment-gateway-store",
      partialize: (state) => ({
        transactions: state.transactions,
        selectedTransactionId: state.selectedTransactionId,
      }),
    },
  ),
);
