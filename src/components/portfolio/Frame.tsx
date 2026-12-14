import { Link, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { contactLinks } from '../../data/portfolio';
import { signatureUrl } from '../../lib/portrait';

export function Navigation({ ar }: { ar: boolean }) {
  const { pathname, hash, search } = useLocation();
  const menu = useRef<HTMLDialogElement>(null);
  const home = ar ? '/ar' : '';
  const target = ar ? pathname.slice(3) || '/' : '/ar' + (pathname === '/' ? '' : pathname);
  const links = [
    ['/#network', 'Project map', 'خريطة المشاريع'],
    ['/about', 'About', 'عنّي'],
    ['/work', 'Work', 'المشاريع'],
    ['/#reel', 'Creative reel', 'الإعلانات'],
    ['/contact', 'Contact', 'تواصل معي'],
  ];
  useEffect(() => {
    menu.current?.close();
  }, [pathname, hash, search]);
  return (
    <>
      <header className="edition-bar">
        <Link to={home || '/'} className="monogram" aria-label={ar ? 'الرئيسية' : 'Home'}>
          <img src={signatureUrl} alt="Mohamed Aman" />
        </Link>
        <nav>
          {links.map(([to, en, arabic]) => (
            <Link key={to} to={home + to}>
              {ar ? arabic : en}
            </Link>
          ))}
        </nav>
        <Link lang={ar ? 'en' : 'ar'} to={target + search + hash}>
          {ar ? 'English' : 'العربية'}
        </Link>
        <a href="/Mohamed-Aman-CV.pdf" download>
          {ar ? 'السيرة الذاتية' : 'Download CV'} ↓
        </a>
        <button onClick={() => menu.current?.showModal()}>
          <span className="hamburger" aria-hidden="true" />
          <span className="sr">{ar ? 'القائمة' : 'Menu'}</span>
        </button>
      </header>
      <dialog className="edition-menu" ref={menu} aria-label={ar ? 'القائمة' : 'Menu'}>
        <button onClick={() => menu.current?.close()}>{ar ? 'إغلاق' : 'Close'} ×</button>
        {links.map(([to, en, arabic]) => (
          <Link key={to} onClick={() => menu.current?.close()} to={home + to}>
            {ar ? arabic : en}
          </Link>
        ))}
      </dialog>
    </>
  );
}
export function Endnote({ ar }: { ar: boolean }) {
  return (
    <footer id="contact" className="endnote">
      <Link to={ar ? '/ar/contact' : '/contact'}>{ar ? 'نبدأ مشروع؟ ←' : 'Let’s talk →'}</Link>
      <nav>
        {contactLinks.map((l, i) => (
          <a href={l.href} key={l.label}>
            {ar ? ['واتساب', 'البريد الإلكتروني', 'لينكدإن'][i] : l.label}
          </a>
        ))}
        <Link to={ar ? '/ar/privacy' : '/privacy'}>{ar ? 'الخصوصية' : 'Privacy'}</Link>
        <a href="#top">{ar ? 'للأعلى' : 'Back to top'} ↑</a>
        <img src={signatureUrl} alt="" />
      </nav>
    </footer>
  );
}
