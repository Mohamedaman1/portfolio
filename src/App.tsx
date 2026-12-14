import { useCallback, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { Navigation, Endnote } from './components/portfolio/Frame';
import IntroOverlay from './components/portfolio/IntroOverlay';
import { useScrollReveal } from './lib/useScrollReveal';
import { useScrollFx } from './lib/useScrollFx';
import Cursor from './components/portfolio/Cursor';
import { ArabicAbout, ArabicCase, ArabicContact, ArabicPrivacy } from './pages/Arabic';
import About from './pages/About';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Privacy from './pages/Privacy';
import WorkDetail from './pages/WorkDetail';
import WorkIndex from './pages/WorkIndex';

const TITLES: Record<string, string> = {
  '/': 'Mohamed Aman — The Growth Edition',
  '/ar/work': 'المشاريع | محمد أمان',
  '/ar/about': 'عن محمد أمان',
  '/ar/contact': 'تواصل مع محمد أمان',
  '/ar/privacy': 'الخصوصية | محمد أمان',
  '/ar': 'محمد أمان | مدير تسويق',
  '/work': 'Work — Mohamed Aman',
  '/about': 'About — Mohamed Aman',
  '/contact': 'Contact — Mohamed Aman',
  '/privacy': 'Privacy policy — Mohamed Aman',
};

/** Scroll to the hash target, or to the top on new navigations. Back/forward keeps the browser's position. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    const key = pathname.replace(/\/$/, '') || '/';
    if (TITLES[key]) document.title = TITLES[key];
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      requestAnimationFrame(() => {
        if (id === 'top') window.scrollTo(0, 0);
        else document.getElementById(id)?.scrollIntoView();
      });
    } else if (type !== 'POP') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash, type]);
  return null;
}

export default function App() {
  const { pathname, hash } = useLocation();
  const ar = /^\/ar(\/|$)/.test(pathname);
  useEffect(() => {
    document.documentElement.lang = ar ? 'ar' : 'en';
    document.documentElement.dir = ar ? 'rtl' : 'ltr';
  }, [ar]);
  useScrollReveal(pathname);
  const main = useRef<HTMLElement>(null);
  useScrollFx(main, pathname);

  // The opening sequence plays once per browser session, on the home page only.
  const [intro, setIntro] = useState(() => {
    try {
      return (
        (pathname === '/' || /^\/ar\/?$/.test(pathname)) &&
        !hash &&
        !sessionStorage.getItem('ma-intro') &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      );
    } catch {
      return false;
    }
  });
  const endIntro = useCallback(() => {
    try {
      sessionStorage.setItem('ma-intro', '1');
    } catch {
      /* private mode: just play it again next time */
    }
    setIntro(false);
  }, []);

  return (
    <div id="top" dir={ar ? 'rtl' : 'ltr'} lang={ar ? 'ar' : 'en'}>
      <a className="skip" href="#main">
        {ar ? 'انتقل للمحتوى' : 'Skip to content'}
      </a>
      {intro && <IntroOverlay ar={ar} onDone={endIntro} />}
      <ScrollManager />
      <Navigation ar={ar} />
      <Cursor />
      {/* a gold sweep marks each page change */}
      <div className="wipe" key={pathname} aria-hidden="true" />
      <main id="main" ref={main}>
        <Routes>
          <Route path="/" element={<Home introDone={!intro} />} />
          <Route path="/ar" element={<Home ar introDone={!intro} />} />
          <Route path="/ar/work" element={<WorkIndex ar />} />
          <Route path="/ar/work/:slug" element={<ArabicCase />} />
          <Route path="/ar/about" element={<ArabicAbout />} />
          <Route path="/ar/contact" element={<ArabicContact />} />
          <Route path="/ar/privacy" element={<ArabicPrivacy />} />
          <Route path="/work" element={<WorkIndex />} />
          <Route path="/work/:slug" element={<WorkDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Endnote ar={ar} />
    </div>
  );
}
