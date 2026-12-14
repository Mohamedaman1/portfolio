import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { portraitUrl } from '../../lib/portrait';

export default function Frontispiece({ ar }: { ar: boolean }) {
  const surface = useRef<HTMLCanvasElement>(null);
  const cover = useRef<HTMLElement>(null);
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    const canvas = surface.current!;
    const host = cover.current!;
    if ('WebGL2RenderingContext' in window) {
      import('../../lib/orbits')
        .then(({ mountOrbits }) => {
          if (!cancelled) dispose = mountOrbits(canvas, host);
        })
        .catch(() => {
          canvas.hidden = true;
        });
    }
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);
  return (
    <section ref={cover} id="intro" className="mast">
      <div className="hero-art" aria-hidden="true">
        <div className="sky">
          <canvas ref={surface} />
        </div>
        <img className="sitter" src={portraitUrl} alt="" fetchPriority="high" />
      </div>
      <div className="hero-name">
        <p className="position">{ar ? 'مدير تسويق' : 'Marketing Manager'}</p>
        <h1>
          <span>{ar ? 'محمد' : 'Mohamed'}</span> <span>{ar ? 'أمان' : 'Aman'}</span>
        </h1>
        <p className="countries">{ar ? 'مصر، السعودية والإمارات' : 'Egypt, Saudi Arabia & the UAE'}</p>
        <div className="hero-links">
          <Link to={ar ? '/ar/work' : '/work'}>
            {ar ? 'تصفّح المشاريع' : 'Selected work'} <span>{ar ? '←' : '→'}</span>
          </Link>
          <a href="#network">
            {ar ? 'خريطة المشاريع' : 'Project map'} <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
