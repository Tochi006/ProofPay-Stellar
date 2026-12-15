import { CheckCircle2, XCircle } from 'lucide-react';

export function VerifiedBadge({ successful }: { successful: boolean }) {
  if (successful) {
    return (
      <span className="inline-flex items-center gap-2 rounded-full bg-brand-100 px-4 py-1.5 text-sm font-semibold text-brand-700 border border-brand-300">
        <CheckCircle2 className="h-4 w-4" />
        Verified on Stellar
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-4 py-1.5 text-sm font-semibold text-red-700 border border-red-300">
      <XCircle className="h-4 w-4" />
      Transaction Failed
    </span>
  );
}
