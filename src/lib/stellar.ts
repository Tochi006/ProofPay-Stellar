import { Horizon } from '@stellar/stellar-sdk';

const SERVER = new Horizon.Server('https://horizon-testnet.stellar.org');

export interface PaymentLine {
  id: string;
  from: string;
  to: string;
  amount: string;
  assetType: string;
  assetCode: string | null;
  assetIssuer: string | null;
}

export interface ReceiptData {
  hash: string;
  successful: boolean;
  createdAt: string;
  memoType: string;
  memo: string;
  fee: string;
  sourceAccount: string;
  ledger: number;
  payments: PaymentLine[];
}

interface TxResponse {
  hash: string;
  successful: boolean;
  created_at: string;
  memo_type?: string;
  memo?: string;
  fee_charged?: number | string;
  source_account: string;
  ledger?: number;
  ledger_attr?: number;
}

export type FetchResult =
  | { kind: 'ok'; data: ReceiptData }
  | { kind: 'not_found'; message: string }
  | { kind: 'invalid'; message: string }
  | { kind: 'error'; message: string };

export function isValidTxHash(hash: string): boolean {
  return /^[0-9a-f]{64}$/i.test(hash.trim());
}

function assetLabel(assetType: string, assetCode?: string, assetIssuer?: string): {
  assetType: string;
  assetCode: string | null;
  assetIssuer: string | null;
} {
  if (assetType === 'native') {
    return { assetType, assetCode: 'XLM', assetIssuer: null };
  }
  return { assetType, assetCode: assetCode ?? null, assetIssuer: assetIssuer ?? null };
}

function paymentFromOperation(
  op: Record<string, unknown> & { id: string; type_i?: number; source_account?: string }
): PaymentLine | null {
  const type = op.type_i;
  if (type === 1) {
    // payment
    return {
      id: op.id,
      from: (op.from as string) ?? (op.source_account as string) ?? '',
      to: (op.to as string) ?? '',
      amount: op.amount as string,
      ...assetLabel(op.asset_type as string, op.asset_code as string | undefined, op.asset_issuer as string | undefined),
    };
  }
  if (type === 2 || type === 3) {
    // path payment strict receive / strict send — show the destination asset and amount
    return {
      id: op.id,
      from: (op.from as string) ?? (op.source_account as string) ?? '',
      to: (op.to as string) ?? '',
      amount: (op.amount as string) ?? (op.destination_amount as string) ?? '0',
      ...assetLabel(op.asset_type as string, op.asset_code as string | undefined, op.asset_issuer as string | undefined),
    };
  }
  if (type === 0) {
    // create account — an initial funding payment
    return {
      id: op.id,
      from: (op.funder as string) ?? (op.source_account as string) ?? '',
      to: (op.account as string) ?? '',
      amount: (op.starting_balance as string) ?? '0',
      ...assetLabel('native'),
    };
  }
  return null;
}

export async function fetchReceipt(rawHash: string): Promise<FetchResult> {
  const hash = rawHash.trim().toLowerCase();

  if (!isValidTxHash(hash)) {
    return {
      kind: 'invalid',
      message:
        'That does not look like a valid Stellar transaction hash. It should be a 64-character hexadecimal string.',
    };
  }

  let tx: TxResponse;
  try {
    tx = (await SERVER.transactions().transaction(hash).call()) as unknown as TxResponse;
  } catch (err: unknown) {
    const anyErr = err as { response?: { status?: number } };
    const status = anyErr?.response?.status;
    if (status === 404) {
      return {
        kind: 'not_found',
        message:
          'No transaction with that hash exists on the Stellar testnet. Double-check the hash, or the transaction may not have been submitted.',
      };
    }
    if (status && status >= 400 && status < 500) {
      return {
        kind: 'error',
        message: `Stellar network rejected the lookup (HTTP ${status}). Please try again.`,
      };
    }
    return {
      kind: 'error',
      message: 'Could not reach the Stellar testnet. Check your connection and try again.',
    };
  }

  let operations: Array<Record<string, unknown> & { id: string; type_i?: number }> = [];
  try {
    const page = await SERVER.operations().forTransaction(hash).call();
    operations = page.records as unknown as typeof operations;
  } catch {
    operations = [];
  }

  const payments: PaymentLine[] = [];
  for (const op of operations) {
    const line = paymentFromOperation(op);
    if (line) payments.push(line);
  }

  const memoType: string = tx.memo_type ?? 'none';
  const memo: string = memoType !== 'none' ? (tx.memo ?? '') : '';

  return {
    kind: 'ok',
    data: {
      hash: tx.hash,
      successful: Boolean(tx.successful),
      createdAt: tx.created_at,
      memoType,
      memo,
      fee: String(tx.fee_charged ?? ''),
      sourceAccount: tx.source_account,
      // The SDK exposes the raw ledger number as ledger_attr; tx.ledger is a fetch function.
      ledger: tx.ledger_attr ?? tx.ledger ?? 0,
      payments,
    },
  };
}

export function formatAmount(amount: string): string {
  const n = Number(amount);
  if (!Number.isFinite(n)) return amount;
  return n.toLocaleString('en-US', { maximumFractionDigits: 7 });
}

export function formatDateTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZoneName: 'short',
  });
}

export function explorerUrl(hash: string): string {
  return `https://stellar.expert/explorer/testnet/tx/${hash}`;
}

export function shortenAddress(addr: string, size = 6): string {
  if (!addr) return '';
  if (addr.length <= size * 2 + 3) return addr;
  return `${addr.slice(0, size)}…${addr.slice(-size)}`;
}

export function buildShareUrl(hash: string, businessName?: string, note?: string): string {
  const params = new URLSearchParams();
  if (businessName) params.set('business', businessName);
  if (note) params.set('note', note);
  const qs = params.toString();
  return `${window.location.origin}/receipt/${hash}${qs ? `?${qs}` : ''}`;
}
