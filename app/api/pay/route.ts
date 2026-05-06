import { NextResponse } from "next/server";
import { PaymentPayload } from "@/types/payment";

interface SuccessResponse {
  outcome: "success";
}

interface FailedResponse {
  outcome: "failed";
  reason: string;
}

interface TimeoutResponse {
  outcome: "timeout";
}

const failureReasons = [
  "Insufficient funds.",
  "Card declined by issuer.",
  "Fraud check failed.",
];

const randomFailureReason = (): string =>
  failureReasons[Math.floor(Math.random() * failureReasons.length)] ?? "Payment failed.";

export async function POST(request: Request) {
  const body = (await request.json()) as PaymentPayload;

  if (!body?.transactionId) {
    return NextResponse.json(
      { outcome: "failed", reason: "Invalid payment payload." } satisfies FailedResponse,
      { status: 400 },
    );
  }

  const random = Math.random();

  if (random < 0.6) {
    return NextResponse.json({ outcome: "success" } satisfies SuccessResponse);
  }

  if (random < 0.85) {
    return NextResponse.json({
      outcome: "failed",
      reason: randomFailureReason(),
    } satisfies FailedResponse);
  }

  await new Promise((resolve) => setTimeout(resolve, 8000));
  return NextResponse.json({ outcome: "timeout" } satisfies TimeoutResponse);
}
