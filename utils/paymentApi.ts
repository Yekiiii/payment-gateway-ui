import { PaymentApiResponse, PaymentPayload } from "@/types/payment";

interface ProcessPaymentSuccess {
  ok: true;
  data: PaymentApiResponse;
}

interface ProcessPaymentFailure {
  ok: false;
  type: "timeout" | "network" | "unknown";
  message: string;
}

export type ProcessPaymentResult = ProcessPaymentSuccess | ProcessPaymentFailure;

const TIMEOUT_MS = 6000;

export const processPayment = async (
  payload: PaymentPayload,
): Promise<ProcessPaymentResult> => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch("/api/pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: false,
        type: "unknown",
        message: "The payment service is currently unavailable. Please try again.",
      };
    }

    const data = (await response.json()) as PaymentApiResponse;
    return { ok: true, data };
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      return {
        ok: false,
        type: "timeout",
        message: "The payment request timed out. Please retry.",
      };
    }

    return {
      ok: false,
      type: "network",
      message: "Network issue detected. Check your connection and try again.",
    };
  } finally {
    clearTimeout(timeout);
  }
};
