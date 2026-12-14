import { gsap } from 'gsap';
import { useCallback, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { EXIT, journey, STOPS } from './journey';

export type JourneyMode = 'scroll' | 'step';

/** Let visitors explore the canvas independently of page scrolling. */
export function useJourney(root: RefObject<HTMLElement | null>) {
  const [stop, setStop] = useState(0);
  const go = useRef<(i: number) => void>(() => {});

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    journey.pos = 0;
    const mm = gsap.matchMedia();

    mm.add({ any: '(min-width: 0px)', reduced: '(prefers-reduced-motion: reduce)' }, (ctx) => {
      const instant = ctx.conditions?.reduced;
      const panels = gsap.utils.toArray<HTMLElement>('.jpanel', el);
      const tl = gsap.timeline({
        paused: true,
        onUpdate: () => setStop(Math.min(STOPS, Math.round(journey.pos))),
      });
      // 1–4: node spread, edge geometry, camera and cluster focus all read this one value
      tl.to(journey, { pos: EXIT, duration: EXIT }, 0);
      // 5: each hub's content arrives as the camera does, and leaves as it departs
      panels.forEach((p, i) => {
        const at = i + 1;
        tl.fromTo(
          p,
          { autoAlpha: 0, yPercent: 16, scale: 0.93 },
          { autoAlpha: 1, yPercent: 0, scale: 1, duration: 0.32, ease: 'power2.out' },
          at - 0.36,
        ).to(p, { autoAlpha: 0, yPercent: -14, scale: 1.04, duration: 0.3, ease: 'power2.in' }, at + 0.2);
        const bits = p.querySelectorAll('.jpanel__bit');
        tl.fromTo(
          bits,
          { autoAlpha: 0, x: 26 },
          { autoAlpha: 1, x: 0, duration: 0.16, stagger: 0.02, ease: 'power2.out' },
          at - 0.34,
        );
      });
      // the overview chrome steps aside as the journey begins, and everything clears on exit
      tl.to(el.querySelectorAll('.network__tagline, .legend'), { autoAlpha: 0, duration: 0.3 }, 0.15);
      tl.to(el.querySelectorAll('.network__caption, .network__foot'), { autoAlpha: 0, duration: 0.4 }, STOPS + 0.35);

      go.current = (i) => {
        gsap.to(tl, {
          time: Math.max(0, Math.min(STOPS, i)),
          duration: instant ? 0 : 0.65,
          ease: 'power2.inOut',
          overwrite: true,
        });
      };
      return () => {
        gsap.killTweensOf(tl);
        go.current = () => {};
      };
    });

    return () => {
      mm.revert();
      journey.pos = 0;
    };
  }, [root]);

  const goTo = useCallback((i: number) => go.current(i), []);
  return { stop, mode: 'step' as const, goTo };
}
