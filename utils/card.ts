import { CardType } from "@/types/payment";

export const getCardDigits = (value: string): string => value.replace(/\D/g, "");

export const detectCardType = (cardNumber: string): CardType => {
  const digits = getCardDigits(cardNumber);

  if (/^4/.test(digits)) {
    return "visa";
  }

  if (/^3[47]/.test(digits)) {
    return "amex";
  }

  if (/^(5[1-5])/.test(digits) || /^(2(2[2-9]|[3-6]\d|7[01]|720))/.test(digits)) {
    return "mastercard";
  }

  return "unknown";
};

export const formatCardNumber = (value: string): string => {
  const digits = getCardDigits(value).slice(0, 16);
  return digits.replace(/(.{4})/g, "$1 ").trim();
};

export const maskCardNumber = (value: string): string => {
  const digits = getCardDigits(value);
  if (!digits) {
    return "**** **** **** ****";
  }

  const lastFour = digits.slice(-4);
  return `**** **** **** ${lastFour}`;
};

export const formatExpiry = (value: string): string => {
  const digits = value.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) {
    return digits;
  }
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};
