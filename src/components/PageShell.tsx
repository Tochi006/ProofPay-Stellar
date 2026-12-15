import type { ReactNode } from 'react';
import { StellarLogo } from '@/components/StellarLogo';

export function PageShell({
  children,
  onHome,
  showHome,
}: {
  children: ReactNode;
  onHome?: () => void;
  showHome?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="no-print sticky top-0 z-10 border-b border-ink-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={onHome}
            className="flex items-center gap-2 rounded-lg px-1 py-1 text-left"
          >
            <StellarLogo className="h-7 w-7 text-brand-600" />
            <span className="text-lg font-bold tracking-tight text-ink-900">ProofPay</span>
          </button>
          {showHome && onHome && (
            <button
              type="button"
              onClick={onHome}
              className="rounded-lg border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100"
            >
              New receipt
            </button>
          )}
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="no-print border-t border-ink-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-ink-400 sm:flex-row sm:px-6">
          <span>ProofPay — proof-of-payment receipts on the Stellar testnet.</span>
          <span>Not affiliated with the Stellar Development Foundation.</span>
        </div>
      </footer>
    </div>
  );
}
