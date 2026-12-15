import { QRCodeSVG } from 'qrcode.react';
import { ArrowDownRight, ArrowRight, ExternalLink, Link2, QrCode } from 'lucide-react';
import { VerifiedBadge } from '@/components/VerifiedBadge';
import { CopyButton } from '@/components/CopyButton';
import {
  type ReceiptData,
  formatAmount,
  formatDateTime,
  explorerUrl,
  shortenAddress,
  buildShareUrl,
} from '@/lib/stellar';
import type { ReceiptExtras } from '@/App';

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-3">
      <dt className="text-xs font-medium uppercase tracking-wider text-ink-400">{label}</dt>
      <dd className="mt-1 text-sm text-ink-800 break-all">{children}</dd>
    </div>
  );
}

function Address({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[13px]">
      <span>{value}</span>
      <CopyButton value={value} label="address" />
    </span>
  );
}

function ExtrasDisclaimer() {
  return (
    <p className="mt-2 text-[11px] leading-relaxed text-ink-400">
      Business details are provided by the issuer and are not verified on-chain.
    </p>
  );
}

export function Receipt({ data, extras }: { data: ReceiptData; extras: ReceiptExtras }) {
  const shareUrl = buildShareUrl(data.hash, extras.businessName, extras.note);
  const hasExtras = Boolean(extras.businessName || extras.note);
  const primary = data.payments[0];

  return (
    <article className="print-area mx-auto w-full max-w-2xl overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-sm">
      <header className="flex flex-col gap-4 border-b border-ink-200 bg-gradient-to-r from-brand-700 to-brand-600 px-6 py-6 sm:px-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-100">
            Proof of Payment
          </p>
          <h1 className="mt-1 text-2xl font-bold text-white">ProofPay Receipt</h1>
        </div>
        <VerifiedBadge successful={data.successful} />
      </header>

      {hasExtras && (
        <div className="border-b border-ink-200 bg-ink-50 px-6 py-4 sm:px-8">
          {extras.businessName && (
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-ink-400">Business</p>
              <p className="mt-0.5 text-base font-semibold text-ink-800">{extras.businessName}</p>
            </div>
          )}
          {extras.note && (
            <div className={extras.businessName ? 'mt-3' : ''}>
              <p className="text-xs font-medium uppercase tracking-wider text-ink-400">Note</p>
              <p className="mt-0.5 text-sm text-ink-700">{extras.note}</p>
            </div>
          )}
          <ExtrasDisclaimer />
        </div>
      )}

      <div className="px-6 py-4 sm:px-8">
        {primary && (
          <div className="border-b border-ink-100 py-5 text-center">
            <p className="text-xs font-medium uppercase tracking-wider text-ink-400">Amount</p>
            <p className="mt-1 text-4xl font-extrabold tracking-tight text-ink-900">
              {formatAmount(primary.amount)}{' '}
              <span className="text-brand-600">{primary.assetCode ?? primary.assetType}</span>
            </p>
            <p className="mt-2 font-mono text-xs text-ink-400">
              To {shortenAddress(primary.to)}
            </p>
          </div>
        )}
        <dl className="divide-y divide-ink-100">
          <Row label="Transaction Hash">
            <Address value={data.hash} />
          </Row>
          <Row label="Date & Time">{formatDateTime(data.createdAt)}</Row>
          <Row label="Status">
            <span className={data.successful ? 'font-semibold text-brand-600' : 'font-semibold text-red-600'}>
              {data.successful ? 'Success' : 'Failed'}
            </span>
            <span className="ml-2 text-ink-400">· Ledger #{data.ledger}</span>
          </Row>
          <Row label="Memo">
            {data.memoType === 'none' || !data.memo ? (
              <span className="text-ink-400">No memo</span>
            ) : (
              <span className="font-mono text-[13px]">{data.memo}</span>
            )}
          </Row>
        </dl>

        <section className="mt-2">
          <h2 className="text-xs font-medium uppercase tracking-wider text-ink-400">
            {data.payments.length > 0 ? `Payment${data.payments.length > 1 ? 's' : ''}` : 'Payment details'}
          </h2>
          {data.payments.length === 0 ? (
            <p className="mt-3 rounded-lg bg-ink-50 px-4 py-3 text-sm text-ink-500">
              This transaction contains no payment operations (it may be a create-account or
              account-merge). Core transaction details are shown above.
            </p>
          ) : (
            <ul className="mt-1 divide-y divide-ink-100">
              {data.payments.map((p) => (
                <li key={p.id} className="py-3">
                  <div className="flex items-center gap-2 text-base font-semibold text-ink-800">
                    <ArrowRight className="h-4 w-4 text-brand-500" />
                    <span>
                      {formatAmount(p.amount)}{' '}
                      <span className="text-brand-600">{p.assetCode ?? p.assetType}</span>
                    </span>
                  </div>
                  {p.assetIssuer && (
                    <p className="mt-1 text-xs text-ink-400">
                      Issuer: <span className="font-mono">{p.assetIssuer}</span>
                    </p>
                  )}
                  <div className="mt-2 space-y-1">
                    <p className="flex items-center gap-2 text-sm text-ink-600">
                      <ArrowDownRight className="h-3.5 w-3.5 text-ink-300" />
                      <span className="text-xs font-medium uppercase tracking-wide text-ink-400">From</span>
                      <span className="font-mono text-[12px]">{p.from}</span>
                    </p>
                    <p className="flex items-center gap-2 text-sm text-ink-600">
                      <ArrowDownRight className="h-3.5 w-3.5 text-ink-300" />
                      <span className="text-xs font-medium uppercase tracking-wide text-ink-400">To</span>
                      <span className="font-mono text-[12px]">{p.to}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <dl className="mt-2 divide-y divide-ink-100 border-t border-ink-100">
          <Row label="Transaction Fee">
            {formatAmount(String(Number(data.fee) / 10_000_000))} XLM
          </Row>
          <Row label="Source Account">
            <Address value={data.sourceAccount} />
          </Row>
        </dl>

        <div className="mt-4 flex flex-col gap-4 rounded-xl border border-brand-200 bg-brand-50 p-4 sm:flex-row sm:items-start">
          <div className="flex flex-col items-center gap-1 rounded-lg bg-white p-3 shadow-sm">
            <QRCodeSVG value={shareUrl} size={104} level="M" />
            <p className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider text-ink-400">
              <QrCode className="h-3 w-3" />
              Scan to verify
            </p>
          </div>
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-brand-700">
              <Link2 className="h-3.5 w-3.5" />
              Shareable link
            </p>
            <p className="mt-1 break-all font-mono text-[12px] text-ink-700">{shareUrl}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <CopyButton value={shareUrl} label="share link" />
              <a
                href={explorerUrl(data.hash)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700 no-print"
              >
                <ExternalLink className="h-3 w-3" />
                View on explorer
              </a>
            </div>
          </div>
        </div>
      </div>

      <footer className="border-t border-ink-200 bg-ink-50 px-6 py-4 text-center text-xs text-ink-400 sm:px-8">
        Verified against the Stellar testnet via Horizon. This receipt is generated from
        on-chain data and can be re-verified by anyone with the link.
      </footer>
    </article>
  );
}
