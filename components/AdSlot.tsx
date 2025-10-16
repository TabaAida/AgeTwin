type Props = { position?: 'top' | 'bottom' };

export function AdSlot({ position = 'top' }: Props) {
  return (
    <div className={`ad-slot ad-${position}`} aria-label={`Ad placeholder ${position}`}>
      {/* Example AdSense block (enable after approval)
      <ins class="adsbygoogle"
           style={{ display: 'block' }}
           data-ad-client="YOUR-CLIENT-ID"
           data-ad-slot="1234567890"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
      */}
      <span>Ad placeholder</span>
    </div>
  );
}


