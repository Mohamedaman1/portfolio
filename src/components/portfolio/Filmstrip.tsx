import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const frames = [
  ['audio', 'Unplug', 'تحرّر', 'the city.', 'من الضجيج'],
  ['watch', 'On your', 'وقتك', 'time.', 'ملكك'],
  ['study', 'Beat', 'اسبق', 'your shadow.', 'ظلّك'],
  ['scent', 'After', 'بعد', 'hours.', 'الغروب'],
  ['camera', 'Keep', 'احتفظ', 'the blur.', 'باللحظة'],
];

export default function Filmstrip({ ar }: { ar: boolean }) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = root.current!;
    const rows = el.querySelectorAll<HTMLElement>('.reel-track');
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference) and (min-height: 501px)', () => {
      const end = () => el.clientWidth / 2 + 10;
      gsap.fromTo(
        rows,
        { x: () => end() },
        {
          x: () => el.clientWidth - rows[0].scrollWidth - end(),
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.32,
            invalidateOnRefresh: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, []);
  return (
    <section className="filmstrip" id="reel" ref={root}>
      <div className="projection">
        <div className="film-head">
          <h2>{ar ? 'من المنتج إلى الإعلان' : 'The campaign cut'}</h2>
          <a href="#studio">{ar ? 'جرّب بنفسك' : 'Try the studio'} ↓</a>
        </div>
        <div className="negatives" dir="ltr">
          {[false, true].map((creative) => (
            <div key={String(creative)} className={creative ? 'print' : 'raw'}>
              <div className="reel-track">
                {frames.map(([id, top, title, bottom, line]) => (
                  <div className={'shot shot-' + id} key={id}>
                    <img loading="lazy" src={'/media/' + id + '.webp'} alt="" />
                    {creative && (
                      <div dir={ar ? 'rtl' : 'ltr'}>
                        <span>{ar ? title : top}</span>
                        <span>{ar ? line : bottom}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="divider" />
        </div>
        <div className="film-notes" dir="ltr">
          <span>{ar ? 'تصميم تجريبي' : 'Campaign study'}</span>
          <span>{ar ? 'صور الكتالوج' : 'Catalog photos'}</span>
        </div>
      </div>
    </section>
  );
}
