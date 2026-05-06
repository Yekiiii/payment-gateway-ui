"use client";

import { useMemo, useState } from "react";
import { PaymentFormValues } from "@/types/payment";
import { formatCardNumber, formatExpiry } from "@/utils/card";
import { getFormErrors, isFormValid } from "@/utils/validation";

type TouchedFields = Record<keyof PaymentFormValues, boolean>;

const initialValues: PaymentFormValues = {
  cardholderName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
  amount: "",
  currency: "USD",
};

const initialTouched: TouchedFields = {
  cardholderName: false,
  cardNumber: false,
  expiry: false,
  cvv: false,
  amount: false,
  currency: false,
};

export const usePaymentForm = () => {
  const [values, setValues] = useState<PaymentFormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>(initialTouched);

  const errors = useMemo(() => getFormErrors(values), [values]);
  const valid = useMemo(() => isFormValid(values), [values]);

  const updateField = <K extends keyof PaymentFormValues>(
    field: K,
    nextValue: PaymentFormValues[K],
  ) => {
    setValues((previous) => ({ ...previous, [field]: nextValue }));
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const handleTextChange = (field: keyof PaymentFormValues, value: string) => {
    if (field === "cardNumber") {
      updateField(field, formatCardNumber(value));
      return;
    }

    if (field === "expiry") {
      updateField(field, formatExpiry(value));
      return;
    }

    if (field === "cvv") {
      updateField(field, value.replace(/\D/g, "").slice(0, 4));
      return;
    }

    if (field === "amount") {
      updateField(field, value.replace(/[^\d.]/g, ""));
      return;
    }

    updateField(field, value);
  };

  const handleBlur = (field: keyof PaymentFormValues) => {
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const resetForm = () => {
    setValues(initialValues);
    setTouched(initialTouched);
  };

  return {
    values,
    touched,
    errors,
    valid,
    setValues,
    handleTextChange,
    handleBlur,
    resetForm,
  };
};
