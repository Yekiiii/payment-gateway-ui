# SoluLab Payment Gateway Assignment

This project implements a full payment gateway UI simulation using Next.js (App Router) and TypeScript, without any third-party payment SDK.

## Tech Stack

- Next.js App Router
- TypeScript
- Zustand for global state management
- Tailwind CSS

## Features Implemented

- Real-time payment form validation with field-level errors
- Card number auto-formatting (`#### #### #### ####`) and card type detection (Visa, Mastercard, Amex)
- Expiry validation against past dates
- CVV validation (3 digits, 4 for Amex)
- Amount with INR/USD currency support
- Live payment card preview
- Full payment lifecycle: `Idle -> Processing -> Success | Failed | Timeout`
- Mock gateway route at `app/api/pay/route.ts` with weighted outcomes:
  - Success: ~60%
  - Failed: ~25%
  - Timeout response after 8 seconds: ~15%
- Frontend timeout handling using `AbortController` with 6-second cutoff
- Retry support up to 3 attempts per transaction
- Idempotent retry flow using the same `transactionId` per transaction (`crypto.randomUUID()`)
- Persistent transaction history via localStorage (through Zustand persist middleware)
- Clickable transaction history with transaction details panel
- Basic accessibility support:
  - Visible labels
  - `aria-describedby` wiring for errors
  - Focus management on result state changes

## Project Structure

- `app/` - app router pages and API route
- `components/` - UI components split by responsibility
- `hooks/` - custom hooks for form state handling
- `store/` - Zustand global store
- `types/` - TypeScript models/interfaces
- `utils/` - formatting, validation, and API helpers

## Setup Instructions

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Open:

```text
http://localhost:3000
```

## Assumptions

- Card number length is validated to 16 digits as per assignment example formatting.
- Timeout behavior is handled on the frontend via abort at 6 seconds, even though server timeout response arrives at 8 seconds.
- Retry attempts are tracked per transaction and same transaction ID is reused until success or max retry reached.

## Improvements With More Time

- Add unit tests for validation and utility functions.
- Add integration tests for payment lifecycle and retry behavior.
- Improve card number validation with Luhn algorithm.
- Add optimistic UI skeletons and micro-interactions for better slow-network UX.
- Add filters/search for transaction history.
