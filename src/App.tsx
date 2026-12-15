import { useCallback, useEffect, useState } from 'react';
import { Home } from '@/pages/Home';
import { ReceiptPage } from '@/pages/ReceiptPage';
import { isValidTxHash } from '@/lib/stellar';

export interface ReceiptExtras {
  businessName: string;
  note: string;
}

function parseLocation(): { hash: string | null; extras: ReceiptExtras } {
  const extras: ReceiptExtras = {
    businessName: new URLSearchParams(window.location.search).get('business')?.trim() ?? '',
    note: new URLSearchParams(window.location.search).get('note')?.trim() ?? '',
  };
  const match = window.location.pathname.match(/^\/receipt\/([A-Za-z0-9]+)\/?$/);
  if (!match) return { hash: null, extras };
  const hash = decodeURIComponent(match[1]).toLowerCase();
  return { hash: isValidTxHash(hash) ? hash : null, extras };
}

export default function App() {
  const [route, setRoute] = useState(parseLocation);

  useEffect(() => {
    const onPop = () => setRoute(parseLocation());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const goHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setRoute(parseLocation());
  }, []);

  const navigateToReceipt = useCallback((hash: string, extras: ReceiptExtras) => {
    const params = new URLSearchParams();
    if (extras.businessName) params.set('business', extras.businessName);
    if (extras.note) params.set('note', extras.note);
    const qs = params.toString();
    window.history.pushState({}, '', `/receipt/${hash.toLowerCase()}${qs ? `?${qs}` : ''}`);
    setRoute({ hash: hash.toLowerCase(), extras });
    window.scrollTo({ top: 0 });
  }, []);

  if (route.hash) {
    return <ReceiptPage hash={route.hash} extras={route.extras} onHome={goHome} />;
  }
  return <Home onGenerate={navigateToReceipt} />;
}
