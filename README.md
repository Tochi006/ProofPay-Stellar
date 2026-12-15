# ProofPay

ProofPay is a proof-of-payment receipt maker for the **Stellar testnet**. Paste a
Stellar transaction hash and the app fetches that transaction live from the Stellar
testnet Horizon API, including its payment operations, and renders it as a clean,
professional receipt.

## What it does

- **Home page** with a single input box — paste a Stellar transaction hash and click
  "Generate Receipt".
- **Live verification** against `https://horizon-testnet.stellar.org` using the official
  Stellar JavaScript SDK (`@stellar/stellar-sdk`). Nothing is stored locally, so a
  receipt can never drift from what the blockchain actually says.
- **Professional receipt** showing:
  - Sender address
  - Receiver address
  - Amount and asset (native XLM or issued assets)
  - Date and time
  - Memo (if any)
  - Transaction status and ledger number
  - Transaction fee
  - Full transaction hash (copyable)
- **Shareable link** — every receipt lives at `/receipt/<HASH>`, so anyone with the
  link re-verifies it against the chain themselves.
- **"Verified on Stellar"** badge when the transaction is found and successful, and a
  clear, friendly error when the hash is invalid or the transaction cannot be found.
- **Print / Save as PDF** button that produces a clean paper/PDF copy of the receipt
  (navigation and buttons are hidden in the printed output).
- **Responsive design** that works on phones as well as desktops.

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- `@stellar/stellar-sdk` (official Stellar JavaScript SDK)
- `lucide-react` for icons

## Running it

```bash
# install dependencies
npm install

# start the dev server
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

### Building for production

```bash
npm run build
npm run preview
```

## Trying it out

You need a real testnet transaction hash. The easiest way to get one:

1. Create a funded testnet account at <https://laboratory.stellar.org> (account
   creator funds it with friendbot XLM).
2. Send a payment to another testnet account from the Laboratory's transaction
   builder or any testnet wallet.
3. Copy the resulting transaction hash and paste it into ProofPay.

## Deploying to a real domain

Because receipts are served from `/receipt/<HASH>`, the host should serve `index.html`
for unknown routes (SPA fallback). On Netlify, Vercel, or Cloudflare Pages this is a
one-line redirect rule (`/* → /index.html`, status 200).

## Notes

- This app reads only public data from the Horizon testnet API. It never asks for or
  handles secret keys.
- The testnet is a shared sandbox; transaction data there is not real value.
