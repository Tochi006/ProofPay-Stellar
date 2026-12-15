# Project memory

## Product intent & audience

- **ProofPay**: proof-of-payment receipt maker for the **Stellar testnet** only — never Solana or other chains.
- Users paste a Stellar transaction hash on the home page and generate a verifiable receipt (sender, receiver, amount, asset, datetime, memo, status, hash).
- Receipts live at `/receipt/HASH` and re-verify live from the chain on every visit — no database; Horizon is the source of truth. Receipts can't be faked or edited.
- Audience: people needing shareable, trustworthy payment proof; a README documents purpose and how to run it.

## Brand personality & voice

- Trustworthy, professional, transparent — verification is the core promise.
- Clear, friendly error messaging (invalid hash, not found, network issues).

## Visual design & UX direction

- Simple, modern, mobile-friendly; avoid cookie-cutter layouts (per global instructions).
- Green Stellar-inspired color scheme; purple is explicitly avoided.
- Custom fonts; feature cards below the home form (on-chain verification, shareable links, PDF export).
- Receipt layout: bank-transfer-style header block — optional Business name/Note highlighted block at top (with disclaimer: "Business details are provided by the issuer and are not verified on-chain."), then payment amount in large bold type with asset beside it, receiver's shortened address beneath. Then full details: ledger number, transaction fee, copyable address/hash chips, "Verified on Stellar" badge (and a "Transaction Failed" badge for failed txs).
- Every receipt includes a QR code linking to its own `/receipt/HASH` page; part of the receipt so it prints/PDF-exports too; QR-encoded links carry the business-name/note params.
- Receipt action buttons: Print / Save as PDF, Re-verify, block-explorer link, and "Share Receipt" — phones open the native share sheet with the receipt link; desktop copies the link and shows an inline "Link copied" confirmation on the button.
- Print/PDF styles hide nav and buttons; the amount header and receipt body print/export.
- Tech: Vite + React, JSX + Tailwind, lucide-react icons, `@/` path alias; official `@stellar/stellar-sdk`; lightweight routing (no router library installed); small QR rendering library.

## Decisions, constraints & rationale

- Hard constraint: Stellar testnet Horizon (`https://horizon-testnet.stellar.org`) as the only data source.
- SDK's transaction call builder no longer supports `include('operations')` — operations are fetched separately via `tx.operations()` and support regular payments, path payments, and create-account fundings.
- Data layer uses plain Horizon JSON fields via a plain interface, avoiding SDK union-type friction; ledger number is read from the raw Horizon response.
- Hash format validated client-side (70-char hex) before querying.
- Horizon amounts are in stroops; display values must convert (1 XLM = 10,000,000 stroops). Applied to Transaction Fee (e.g. 100 stroops → 0.00001 XLM); assume other XLM amounts follow the same rule.
- Business name/note are optional, passed via URL parameters on shareable links; presentation-only metadata, never on-chain — hence the issuer disclaimer.
- Share button uses the Web Share API when available (`navigator.share`) with clipboard fallback on desktop — no extra dependencies.
- Deployment requires SPA fallback routing for `/receipt/HASH` (one-line rule on Netlify/Vercel/Cloudflare Pages); dev preview handles it automatically.
- No extra UI/icon packages beyond defaults (per global instructions); small QR library added as necessary. No auth or secrets needed — all data is public chain data.

## Open questions & assumptions

- No auth or persistence — assumed acceptable since receipts re-verify on-chain.
- Mainnet support out of scope for now; testnet only.
- PDF export relies on browser print-to-PDF; may need a dedicated library if richer export is requested.
- User reported fee still showing "100 XLM" after conversion was implemented; believed to be a stale preview — confirm the correct 0.00001 XLM display after hard refresh.
- Verify payment amounts (not just fees) display with correct stroops→XLM conversion in the new large amount header.