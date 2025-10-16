import { useEffect } from 'react';
import type { CSSProperties } from 'react';

type Props = { slot: string; style?: CSSProperties };

export default function AdSlot({ slot, style }: Props) {
  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).adsbygoogle) {
      try { ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({}); } catch {}
    }
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={style ?? { display: 'block' }}
      data-ad-client="ca-pub-2571147225025713"
      data-ad-slot={slot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}


