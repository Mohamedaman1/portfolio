import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { buildGraph } from '../../lib/networkLayout';
import { journey } from '../../lib/journey';
import { hubs, journeyStops, projects, type HubId } from '../../data/portfolio';
import { areas, capabilities, cases, projectTitle } from '../../data/arabic';
import type { NetworkHandle } from '../network/NetworkCanvas';

const NetworkCanvas = lazy(() => import('../network/NetworkCanvas'));

export default function Atlas({ ar, active }: { ar: boolean; active: boolean }) {
  const ref = useRef<NetworkHandle>(null);
  const container = useRef<HTMLDivElement>(null);
  const [portrait, setPortrait] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const graph = useMemo(() => {
    const data = buildGraph(portrait ? 'portrait' : 'landscape');
    if (ar)
      for (const node of data.nodes) {
        const [kind, key] = node.id.split(':');
        if (kind === 'hub') node.label = areas[key as HubId];
        if (kind === 'project') node.label = cases[key][0];
        if (kind === 'skill') node.label = capabilities[key];
      }
    return data;
  }, [ar, portrait]);

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    const observer = new ResizeObserver(([entry]) =>
      setPortrait(entry.contentRect.width < entry.contentRect.height * 0.95),
    );
    observer.observe(container.current!);
    return () => {
      observer.disconnect();
      query.removeEventListener('change', update);
      gsap.killTweensOf(journey);
      journey.pos = 0;
    };
  }, []);
  function select(id: string | null) {
    setSelected(id);
    if (!id || id.startsWith('hub:')) {
      const pos = journeyStops.findIndex((s) => 'hub:' + s.hub === id) + 1;
      ref.current?.reset();
      gsap.to(journey, { pos, duration: reduced ? 0 : 0.85, ease: 'power2.inOut', overwrite: true });
    } else ref.current?.focus(id);
  }
  const node = graph.nodes.find((n) => n.id === selected);
  const related = projects.filter(
    (p) =>
      selected === 'project:' + p.slug ||
      p.skills.some((s) => selected === 'skill:' + s) ||
      p.hubs.some((h) => selected === 'hub:' + h),
  );
  const path = ar ? '/ar/work' : '/work';
  return (
    <section className="atlas" id="network">
      <div className="atlas-head">
        <h2>{ar ? 'خريطة المشاريع' : 'Project map'}</h2>
        <Link to={path}>{ar ? 'عرض كقائمة ←' : 'List view →'}</Link>
      </div>
      <div className="atlas-body">
        <div className="places">
          {hubs.map((h) => (
            <button key={h.id} aria-pressed={selected === 'hub:' + h.id} onClick={() => select('hub:' + h.id)}>
              {ar ? areas[h.id] : h.label}
            </button>
          ))}
        </div>
        <div className="map-stage" ref={container} dir="ltr">
          <Suspense fallback={<p>{ar ? 'تحميل الخريطة…' : 'Loading map…'}</p>}>
            <NetworkCanvas
              ref={ref}
              graph={graph}
              selectedId={selected}
              onSelect={select}
              active={active}
              reducedMotion={reduced}
              insetRight={0}
              insetBottom={0}
              journeyRight={0}
              journeyBottom={0}
              ar={ar}
            />
          </Suspense>
          <div className="map-actions">
            <button aria-label={ar ? 'تكبير' : 'Zoom in'} onClick={() => ref.current?.zoom(1.4)}>
              +
            </button>
            <button aria-label={ar ? 'تصغير' : 'Zoom out'} onClick={() => ref.current?.zoom(1 / 1.4)}>
              −
            </button>
            <button onClick={() => select(null)}>{ar ? 'إعادة الضبط' : 'Reset'}</button>
          </div>
        </div>
      </div>
      <div className="connections" aria-live="polite">
        <strong>
          {node?.label || (ar ? 'اختر مجالًا أو نقطة على الخريطة' : 'Choose a practice or a point on the map')}
        </strong>
        {related.map((p) => (
          <Link key={p.slug} to={path + '/' + p.slug}>
            {projectTitle(p, ar)} {ar ? '←' : '→'}
          </Link>
        ))}
      </div>
    </section>
  );
}
