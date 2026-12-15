import { useEffect, useState } from 'react';
import { AlertCircle, Check, Loader2, Printer, RotateCw, Share2 } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { Receipt } from '@/components/Receipt';
import { type FetchResult, fetchReceipt, buildShareUrl } from '@/lib/stellar';
import type { ReceiptExtras } from '@/App';

type Phase = 'loading' | 'done' | 'error';

export function ReceiptPage({ hash, extras, onHome }: { hash: string; extras: ReceiptExtras; onHome: () => void }) {
  const [phase, setPhase] = useState<Phase>('loading');
  const [result, setResult] = useState<FetchResult | null>(null);
  const [copied, setCopied] = useState(false);

  async function load() {
    setPhase('loading');
    setResult(null);
    const r = await fetchReceipt(hash);
    setResult(r);
    setPhase(r.kind === 'ok' ? 'done' : 'error');
  }

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash]);

  function handlePrint() {
    window.print();
  }

  async function handleShare() {
    const url = buildShareUrl(hash, extras.businessName, extras.note);
    const shareData: ShareData = { title: 'ProofPay Receipt', url };
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // user dismissed the share sheet — fall through to copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <PageShell onHome={onHome} showHome>
      <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="no-print mb-6 flex items-center justify-end gap-2">
          {phase === 'done' && (
            <>
              <button
                type="button"
                onClick={load}
                className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-medium text-ink-600 shadow-sm transition-colors hover:bg-ink-100"
              >
                <RotateCw className="h-4 w-4" />
                Re-verify
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 rounded-xl border border-ink-200 bg-white px-4 py-2.5 text-sm font-medium text-ink-600 shadow-sm transition-colors hover:bg-ink-100"
              >
                {copied ? <Check className="h-4 w-4 text-brand-600" /> : <Share2 className="h-4 w-4" />}
                {copied ? 'Link copied' : 'Share Receipt'}
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
              >
                <Printer className="h-4 w-4" />
                Print / Save as PDF
              </button>
            </>
          )}
        </div>

        {phase === 'loading' && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-ink-200 bg-white py-24 text-ink-400">
            <Loader2 className="h-8 w-8 animate-spin text-brand-600" />
            <p className="mt-4 text-sm">Verifying on the Stellar testnet…</p>
          </div>
        )}

        {phase === 'error' && result && result.kind !== 'ok' && (
          <div className="mx-auto max-w-xl rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
            <h2 className="mt-4 text-lg font-semibold text-red-800">
              {result.kind === 'not_found'
                ? 'Transaction not found'
                : result.kind === 'invalid'
                  ? 'Invalid transaction hash'
                  : 'Something went wrong'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-red-700">{result.message}</p>
            <p className="mt-4 break-all font-mono text-xs text-red-500">{hash}</p>
            <button
              type="button"
              onClick={onHome}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              Try another hash
            </button>
          </div>
        )}

        {phase === 'done' && result?.kind === 'ok' && <Receipt data={result.data} extras={extras} />}
      </div>
    </PageShell>
  );
}
