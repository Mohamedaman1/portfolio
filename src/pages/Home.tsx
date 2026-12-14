import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { illustrationUrl, introPortraitUrl, portraitUrl, signatureUrl } from '../lib/portrait';
import { Career, Delivery } from '../components/portfolio/Fieldwork';
import IndustryExplorer from '../components/portfolio/IndustryExplorer';
import Atlas from '../components/portfolio/Atlas';
import { projectBySlug, projects } from '../data/portfolio';
import { cases, markets, projectTitle } from '../data/arabic';

function Signal() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    let width = 0,
      height = 0,
      frame = 0;
    let x = 0.5,
      y = 0.5,
      aimX = x,
      aimY = y;
    let visible = false;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const draw = (time: number) => {
      const phase = motion.matches ? 0 : time * 0.00044;
      x += (aimX - x) * 0.075;
      y += (aimY - y) * 0.075;
      ctx.clearRect(0, 0, width, height);
      const count = width < 700 ? 24 : 40;
      for (let line = 0; line < count; line++) {
        const k = line / count;
        ctx.beginPath();
        for (let u = 0; u <= 1.01; u += 0.009) {
          const distance = Math.abs(u - 0.5);
          const bend = Math.sin(distance * 10 + phase + k * 2.4);
          const pull = Math.exp(-45 * (x - u) ** 2) * (y - 0.5);
          const v = 0.49 + bend * 0.19 + (k - 0.5) * (0.54 + 0.24 * Math.cos(u * 10 - phase)) + pull * 0.56;
          ctx.lineTo(u * width, v * height);
        }
        ctx.strokeStyle = 'rgba(222,183,117,' + (0.2 + 0.6 * (1 - k)) + ')';
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      if (visible && !motion.matches) frame = requestAnimationFrame(draw);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      width = el.clientWidth;
      height = el.clientHeight;
      const scale = Math.min(devicePixelRatio, 2);
      el.width = width * scale;
      el.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      restart();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    const move = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      aimX = (event.clientX - box.left) / width;
      aimY = (event.clientY - box.top) / height;
    };
    const parent = el.parentElement!;
    parent.addEventListener('pointermove', move);
    motion.addEventListener('change', restart);
    observer.observe(el);
    resize.observe(el);
    return () => {
      parent.removeEventListener('pointermove', move);
      motion.removeEventListener('change', restart);
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" className="signal" />;
}

function Masthead({ ar }: { ar: boolean }) {
  const [photo, setPhoto] = useState(0);
  const portraits = [introPortraitUrl, portraitUrl, illustrationUrl];
  return (
    <section id="intro" className="mast">
      <h1>
        <span>{ar ? 'محمد' : 'MOHAMED'}</span> <span>{ar ? 'أمان' : 'AMAN'}</span>
      </h1>
      <div className="plate">
        <Signal />
        <button
          className="negative"
          onClick={() => setPhoto((photo + 1) % portraits.length)}
          aria-label={ar ? 'تغيير الصورة' : 'Switch portrait'}
        >
          <img key={photo} alt="" src={portraits[photo]} fetchPriority="high" />
          <img className="autograph" src={signatureUrl} alt="" />
        </button>
        <div className="byline">
          <p>
            {ar ? 'مدير تسويق' : 'Marketing Manager'}
            <br />
            {ar ? 'وخبير إعلانات رقمية' : '& Media Buyer'}
          </p>
          <small>{ar ? 'مصر · السعودية · الإمارات' : 'Egypt / Saudi Arabia / UAE'}</small>
        </div>
        <div className="pitch">
          <p>
            {ar
              ? 'أتابع الإعلان من أول لقطة حتى اتصال المندوب لتسليم الطلب.'
              : 'I follow an ad from its opening frame to the courier’s last call.'}
          </p>
          <Link to={ar ? '/ar/work' : '/work'}>{ar ? 'استكشف أعمالي ←' : 'Explore my work →'}</Link>
        </div>
      </div>
      <nav className="strip">
        {[
          ['network', 'Project map', 'خريطة المشاريع'],
          ['work', 'Selected work', 'أعمال مختارة'],
          ['studio', 'Creative studio', 'استوديو الإعلان'],
          ['delivery', 'Order economics', 'تكلفة الطلب'],
          ['expertise', 'Industries', 'القطاعات'],
          ['about', 'Experience', 'الخبرة'],
        ].map(([id, en, arabic]) => (
          <a key={id} href={'#' + id}>
            {ar ? arabic : en}
            <span>↓</span>
          </a>
        ))}
      </nav>
    </section>
  );
}

function Studio({ ar }: { ar: boolean }) {
  const [variant, setVariant] = useState(0);
  const designs = ar
    ? [
        ['اسبق', 'ظلّك'],
        ['الشارع', 'ملعبك'],
        ['خطوة', 'أسرع'],
      ]
    : [
        ['BEAT', 'YOUR SHADOW'],
        ['OWN', 'THE STREET'],
        ['ONE', 'STEP AHEAD'],
      ];
  const manual = useRef(false);
  const stage = useRef<HTMLElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  useEffect(() => {
    manual.current = false;
    const ctx = gsap.matchMedia();
    ctx.add('(prefers-reduced-motion: no-preference)', () => {
      const el = stage.current!;
      const input = slider.current!;
      const position = { amount: 8 };
      gsap.to(position, {
        amount: 94,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 44%', scrub: 0.35 },
        onUpdate: () => {
          if (manual.current) return;
          input.value = String(Math.round(position.amount));
          el.style.setProperty('--reveal', position.amount + '%');
        },
      });
    });
    return () => ctx.revert();
  }, []);
  function adjust(amount: number) {
    manual.current = true;
    slider.current!.value = String(amount);
    stage.current!.style.setProperty('--reveal', amount + '%');
  }
  return (
    <section className="studio spread" id="studio" ref={stage}>
      <div>
        <small>{ar ? 'تجربة تصميم مستقلة' : 'Independent design study'}</small>
        <h2>{ar ? 'من الكتالوج إلى الإعلان' : 'One shot. Two reads.'}</h2>
        <p>
          {ar
            ? 'في الكتالوج، العين بتدور على شكل الحذاء. في الإعلان، عايزك تتخيّل أول خطوة. اسحب الفاصل وشوف إزاي الكادر والكلمة بيغيّروا نفس الصورة.'
            : 'In a catalog you look at the shoe. In an ad I want you to feel the first stride. Drag the seam to see what a crop and three words can do.'}
        </p>
        <div className="treatments">
          {(ar ? ['السرعة', 'الشارع', 'الخطوة'] : ['Pace', 'Street', 'Stride']).map((name, i) => (
            <button
              key={i}
              aria-pressed={i === variant}
              onClick={() => {
                setVariant(i);
                adjust(100);
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <a href="https://unsplash.com/photos/164_6wVEHfI">
          {ar ? 'مصدر الصورة · أنسبلاش' : 'Photograph / Unsplash'} ↗
        </a>
      </div>
      <div className="proofing">
        <div className="artboard" dir="ltr">
          <div className="catalog">
            <img loading="lazy" src="/media/study.webp" alt={ar ? 'حذاء رياضي أحمر' : 'Red running shoe'} />
          </div>
          <div className={'poster treatment-' + variant} key={variant} aria-hidden="true">
            <img loading="lazy" src="/media/study.webp" alt="" />
            <b>{designs[variant][0]}</b>
            <b>{designs[variant][1]}</b>
          </div>
          <span className="seam">↔</span>
          <input
            ref={slider}
            type="range"
            min="0"
            max="100"
            defaultValue="50"
            aria-label={ar ? 'نسبة ظهور الإعلان' : 'Reveal the campaign'}
            onInput={(e) => {
              adjust(e.currentTarget.valueAsNumber);
            }}
          />
        </div>
        <div className="legends" dir="ltr">
          {[100, 50, 0].map((amount, i) => (
            <button
              key={amount}
              onClick={() => {
                adjust(amount);
              }}
            >
              {(ar ? ['الإعلان', 'مقارنة', 'الكتالوج'] : ['Campaign', 'Compare', 'Catalog'])[i]}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Selection({ ar }: { ar: boolean }) {
  const [index, setIndex] = useState(0);
  const items = [
    'sportswear-retailer',
    'premium-hair-store-zid',
    'luxury-wig-store',
    'whatsapp-order-automation',
    'physiotherapy-clinic',
  ].map((s) => projectBySlug.get(s)!);
  const current = items[index];
  const path = ar ? '/ar/work' : '/work';
  return (
    <section className="selection spread" id="work">
      <div>
        <h2>{ar ? 'من شغلي' : 'Selected work'}</h2>
        {items.map((p, i) => (
          <button key={p.slug} aria-pressed={i === index} onClick={() => setIndex(i)}>
            {projectTitle(p, ar)} <span>{index === i ? '−' : '+'}</span>
          </button>
        ))}
        <Link to={path}>
          {ar ? 'كل المشاريع' : 'All projects'} ({projects.length}) {ar ? '←' : '→'}
        </Link>
      </div>
      <article key={index} aria-live="polite">
        <small>{ar ? markets[current.market] : current.market}</small>
        <h3>{index === 0 ? <bdi>+250%</bdi> : ar ? cases[current.slug][1] : current.challenge}</h3>
        <p>
          {index === 0
            ? ar
              ? 'زيادة التفاعل العضوي في الجنايني سبورت. قدت تطوير المتجر وساهم العمل في نمو المبيعات بنسبة ٧٠٪.'
              : 'Organic engagement growth at Elganiny Sport. I led the store build and our work contributed to a 70% sales increase.'
            : ar
              ? cases[current.slug][2]
              : current.approach[1]}
        </p>
        <Link to={path + '/' + current.slug}>{ar ? 'تفاصيل المشروع ←' : 'Open project →'}</Link>
      </article>
    </section>
  );
}

export default function Home({ ar = false, introDone }: { ar?: boolean; introDone: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!introDone) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const scope = root.current!;
      const select = gsap.utils.selector(scope);
      const mast = select('.mast')[0];
      gsap.from(select('.mast h1 span'), { yPercent: 110, stagger: 0.09, duration: 0.7, ease: 'power4.out' });
      gsap.from(select('.negative'), { opacity: 0, scale: 0.93, duration: 0.65 });
      gsap.to(select('.mast h1'), {
        scale: 0.74,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: mast, start: 'top top', end: '30% top', scrub: 0.3 },
      });
      gsap.to(select('.negative'), {
        yPercent: 16,
        ease: 'none',
        scrollTrigger: { trigger: mast, start: 'top top', end: 'bottom top', scrub: 0.35 },
      });
      gsap.fromTo(
        select('.ticker div'),
        { xPercent: ar ? -48 : -4 },
        {
          xPercent: ar ? -4 : -48,
          ease: 'none',
          scrollTrigger: { trigger: select('.ticker')[0], start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        },
      );
      gsap.from(select('.total bdi'), {
        scale: 0.65,
        transformOrigin: 'center',
        scrollTrigger: { trigger: select('.total')[0], start: 'top bottom', end: 'center center', scrub: 0.4 },
      });
      select('.spread, .career, .delivery').forEach((section) => {
        gsap.from(section.children, {
          y: 48,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: section, start: 'top 93%', once: true },
        });
      });
    });
    return () => mm.revert();
  }, [introDone, ar]);
  return (
    <div className="edition" ref={root}>
      <Masthead ar={ar} />
      <Atlas ar={ar} active={introDone} />
      <Selection ar={ar} />
      <Studio ar={ar} />
      <section id="impact" className="total">
        <bdi>$2M+</bdi>
        <Link to={(ar ? '/ar' : '') + '/work/three-brands-one-growth-discipline'}>
          {ar
            ? 'إجمالي مبيعات المتاجر التي أدرتها عبر فترات مختلفة ←'
            : 'Combined sales across the stores I managed over multiple engagements →'}
        </Link>
      </section>
      <IndustryExplorer ar={ar} />
      <section id="systems" className="ticker">
        <Link to={(ar ? '/ar' : '') + '/work?category=Systems%20%26%20AI'}>
          {ar ? 'أدوات فريق المبيعات ←' : 'Sales tools & automation →'}
        </Link>
        <div dir="ltr" aria-hidden="true">
          {[0, 1, 2].map((n) => (
            <span key={n}>
              {ar
                ? 'المحادثة  /  الطلب  /  الفاتورة  /  الشحن  /  التسليم  /  '
                : 'Chat  /  Order  /  Invoice  /  Dispatch  /  Delivery  /  '}
            </span>
          ))}
        </div>
      </section>
      <Delivery ar={ar} />
      <div id="about">
        <Career ar={ar} />
      </div>
    </div>
  );
}
