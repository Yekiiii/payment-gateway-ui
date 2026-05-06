import { CardType, PaymentFormValues } from "@/types/payment";
import { detectCardType, getCardDigits } from "@/utils/card";

export type PaymentFormErrors = Record<keyof PaymentFormValues, string>;

const currentYear = (): number => new Date().getFullYear() % 100;
const currentMonth = (): number => new Date().getMonth() + 1;

export const validateCardholderName = (value: string): string => {
  if (!value.trim()) {
    return "Cardholder name is required.";
  }
  if (value.trim().length < 2) {
    return "Cardholder name must be at least 2 characters.";
  }
  return "";
};

export const validateCardNumber = (value: string): string => {
  const digits = getCardDigits(value);
  if (!digits) {
    return "Card number is required.";
  }
  if (digits.length < 16) {
    return "Card number must be 16 digits.";
  }
  return "";
};

export const validateExpiry = (value: string): string => {
  if (!value) {
    return "Expiry date is required.";
  }

  const match = /^(\d{2})\/(\d{2})$/.exec(value);
  if (!match) {
    return "Expiry must be in MM/YY format.";
  }

  const month = Number(match[1]);
  const year = Number(match[2]);

  if (month < 1 || month > 12) {
    return "Expiry month must be between 01 and 12.";
  }

  if (year < currentYear() || (year === currentYear() && month < currentMonth())) {
    return "Card has expired.";
  }

  return "";
};

export const validateCvv = (value: string, cardType: CardType): string => {
  const digits = value.replace(/\D/g, "");
  if (!digits) {
    return "CVV is required.";
  }

  if (cardType === "amex" && digits.length !== 4) {
    return "Amex CVV must be 4 digits.";
  }

  if (cardType !== "amex" && digits.length !== 3) {
    return "CVV must be 3 digits.";
  }

  return "";
};

export const validateAmount = (value: string): string => {
  if (!value.trim()) {
    return "Amount is required.";
  }

  const parsed = Number(value);
  if (Number.isNaN(parsed)) {
    return "Amount must be a valid number.";
  }

  if (parsed <= 0) {
    return "Amount must be greater than 0.";
  }

  return "";
};

export const validateCurrency = (value: string): string => {
  if (!value) {
    return "Currency is required.";
  }
  return "";
};

export const getFormErrors = (values: PaymentFormValues): PaymentFormErrors => {
  const cardType = detectCardType(values.cardNumber);

  return {
    cardholderName: validateCardholderName(values.cardholderName),
    cardNumber: validateCardNumber(values.cardNumber),
    expiry: validateExpiry(values.expiry),
    cvv: validateCvv(values.cvv, cardType),
    amount: validateAmount(values.amount),
    currency: validateCurrency(values.currency),
  };
};

export const isFormValid = (values: PaymentFormValues): boolean =>
  Object.values(getFormErrors(values)).every((error) => error.length === 0);
