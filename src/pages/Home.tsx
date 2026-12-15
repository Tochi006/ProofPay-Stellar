import { useState } from 'react';
import { AlertCircle, ArrowRight, Briefcase, FileText, Receipt as ReceiptIcon, ShieldCheck, Zap } from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { isValidTxHash } from '@/lib/stellar';
import type { ReceiptExtras } from '@/App';

export function Home({ onGenerate }: { onGenerate: (hash: string, extras: ReceiptExtras) => void }) {
  const [value, setValue] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [note, setNote] = useState('');
  const [touched, setTouched] = useState(false);

  const trimmed = value.trim();
  const invalid = touched && trimmed.length > 0 && !isValidTxHash(trimmed);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (isValidTxHash(trimmed)) {
      onGenerate(trimmed, {
        businessName: businessName.trim(),
        note: note.trim(),
      });
    }
  }

  return (
    <PageShell>
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-16 sm:py-24">
        <div className="rounded-full bg-brand-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700">
          Stellar Testnet
        </div>
        <h1 className="mt-6 text-center text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
          Proof of payment,
          <br />
          <span className="text-brand-600">verified on-chain.</span>
        </h1>
        <p className="mt-4 max-w-md text-center text-base text-ink-500">
          Paste a Stellar transaction hash to turn it into a clean, professional receipt
          that anyone can re-verify with a link.
        </p>

        <form onSubmit={submit} className="mt-10 w-full">
          <label htmlFor="tx-hash" className="sr-only">
            Stellar transaction hash
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <ReceiptIcon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-300" />
              <input
                id="tx-hash"
                type="text"
                inputMode="text"
                autoComplete="off"
                spellCheck={false}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onBlur={() => setTouched(true)}
                placeholder="Paste transaction hash (64 characters)"
                className={`w-full rounded-xl border bg-white py-3.5 pl-11 pr-4 font-mono text-sm text-ink-800 shadow-sm outline-none transition-colors placeholder:font-sans placeholder:text-ink-300 focus:ring-2 ${
                  invalid
                    ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                    : 'border-ink-200 focus:border-brand-500 focus:ring-brand-200'
                }`}
              />
            </div>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 active:scale-[0.98] disabled:opacity-50"
              disabled={!trimmed}
            >
              Generate Receipt
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          {invalid && (
            <p className="mt-3 flex items-start gap-2 text-sm text-red-600">
              <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" />
              A Stellar transaction hash is a 64-character hexadecimal string (0-9, a-f).
            </p>
          )}

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="relative">
              <Briefcase className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
              <label htmlFor="business-name" className="sr-only">
                Business name (optional)
              </label>
              <input
                id="business-name"
                type="text"
                autoComplete="off"
                maxLength={80}
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="Business name (optional)"
                className="w-full rounded-xl border border-ink-200 bg-white py-3 pl-10 pr-4 text-sm text-ink-800 shadow-sm outline-none transition-colors placeholder:text-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              />
            </div>
            <div className="relative">
              <FileText className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
              <label htmlFor="note" className="sr-only">
                Note (optional)
              </label>
              <input
                id="note"
                type="text"
                autoComplete="off"
                maxLength={120}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Note (optional)"
                className="w-full rounded-xl border border-ink-200 bg-white py-3 pl-10 pr-4 text-sm text-ink-800 shadow-sm outline-none transition-colors placeholder:text-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
              />
            </div>
          </div>
        </form>

        <dl className="mt-16 grid w-full grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: 'On-chain verified',
              body: 'Every receipt is fetched live from the Stellar testnet, so it can’t be faked or edited.',
            },
            {
              icon: Zap,
              title: 'Instant share link',
              body: 'Each receipt gets its own permanent link you can paste into a chat or invoice.',
            },
            {
              icon: ReceiptIcon,
              title: 'Print or save as PDF',
              body: 'One click turns the receipt into a printout or PDF for your records.',
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
              <Icon className="h-6 w-6 text-brand-600" />
              <dt className="mt-3 text-sm font-semibold text-ink-800">{title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ink-500">{body}</dd>
            </div>
          ))}
        </dl>
      </section>
    </PageShell>
  );
}
