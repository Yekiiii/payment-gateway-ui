export type PaymentStatus = "idle" | "processing" | "success" | "failed" | "timeout";

export type CardType = "visa" | "mastercard" | "amex" | "unknown";

export type Currency = "INR" | "USD";

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: number;
  currency: Currency;
  cardType: CardType;
}

export interface PaymentSuccessResponse {
  outcome: "success";
}

export interface PaymentFailedResponse {
  outcome: "failed";
  reason: string;
}

export interface PaymentTimeoutResponse {
  outcome: "timeout";
}

export type PaymentApiResponse =
  | PaymentSuccessResponse
  | PaymentFailedResponse
  | PaymentTimeoutResponse;

export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  status: Exclude<PaymentStatus, "idle">;
  timestamp: string;
  attempts: number;
  cardholderName: string;
  maskedCardNumber: string;
  expiry: string;
  cardType: CardType;
  failureReason?: string;
}

export interface PaymentFormValues {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: Currency;
}
