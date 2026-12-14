import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contactLinks } from '../../data/portfolio';
import { portraitUrl, introPortraitUrl } from '../../lib/portrait';
import './fieldwork.css';

export function ProfileLinks({ ar = false }) {
  return <div className="profile-links">
    <a href="/Mohamed-Aman-CV.pdf" download>{ar ? 'تحميل السيرة الذاتية' : 'Download CV'} ↓</a>
    {contactLinks.filter(link => ['LinkedIn', 'Email'].includes(link.label)).map(link =>
      <a key={link.label} href={link.href}>{link.label === 'Email' && ar ? 'راسلني' : link.label}</a>
    )}
  </div>;
}

export function Cover({ ar = false }) {
  return <section className="aman-cover" id="intro">
    <div>
      <Link className="gold" to={ar ? '/' : '/ar'} lang={ar ? 'en' : 'ar'}>{ar ? 'English' : 'العربية'}</Link>
      <h1>{ar ? 'محمد أمان' : 'Mohamed Aman'}</h1>
      <h2>{ar ? 'مدير تسويق ومتخصص في شراء الإعلانات' : 'Marketing Manager & Media Buyer'}</h2>
      <p>{ar ? 'في مراجعة حملات الدفع عند الاستلام، أول سؤال بسأله لفريق المبيعات هو كام طلب وصل للعميل بالفعل؟' : 'When a cash-on-delivery campaign looks cheap, my first call is to sales. How many orders actually reached a customer?'}</p>
      <ProfileLinks ar={ar} />
      <div className="cover-index">
        <a href="#delivery">{ar ? 'جرّب الحساب' : 'Run the numbers'} ↓</a>
        <Link to="/work">{ar ? 'المشاريع بالإنجليزية' : 'Selected work'} →</Link>
        {!ar && <a href="#network">Explore the network ↓</a>}
      </div>
    </div>
    <picture>
      <source media="(max-width:760px)" srcSet={introPortraitUrl} />
      <img src={portraitUrl} alt="" fetchPriority="high" />
    </picture>
  </section>;
}

export function Delivery({ ar = false }) {
  const [delivered, setDelivered] = useState(75);
  const cost = (3000 / delivered).toLocaleString(ar ? 'ar-EG' : 'en-US', {maximumFractionDigits: 2});
  return <section className="delivery" id="delivery">
    <div>
      <p className="gold">{ar ? 'مثال افتراضي · الدفع عند الاستلام' : 'Cash on delivery / Illustrative figures'}</p>
      <h2>{ar ? 'إمتى الطلب بـ٣٠ ريال يكلّف ٤٠؟' : 'When does a 30 SAR order cost 40?'}</h2>
      <p>{ar ? 'صرفنا ٣٠٠٠ ريال على الإعلانات وجالنا ١٠٠ طلب. حرّك المؤشر لتغيير عدد الطلبات اللي وصلت. الحساب يشمل تكلفة الإعلان فقط.' : 'Spend 3,000 SAR on ads and take 100 orders. Move the slider to change how many reach the customer. The figure covers ad spend alone.'}</p>
    </div>
    <div>
      <output htmlFor="orders" dir="ltr">{cost} SAR</output>
      <p>{ar ? 'تكلفة الإعلان لكل طلب تم تسليمه' : 'Ad spend per delivered order'}</p>
      <div className="receipts" aria-hidden="true">{Array.from({length:100}, (_,i) =>
        <i className={i < delivered ? 'sent' : ''} key={i} />)}</div>
      <label htmlFor="orders">{ar ? 'طلبات تم تسليمها' : 'Delivered orders'} <bdi>{delivered} / 100</bdi></label>
      <input id="orders" type="range" min="1" max="100" value={delivered}
        onChange={event => setDelivered(event.currentTarget.valueAsNumber)} />
      <Link className="gold" to="/work/whatsapp-order-automation">{ar ? 'تصميم مسار الطلبات بالإنجليزية' : 'See the WhatsApp order workflow'} →</Link>
    </div>
  </section>;
}

export function Career({ ar = false }) {
  const entries = [
    ['Jun 2025', 'Marketing Manager', 'مدير التسويق', 'Viral Social Media Services', 'viral-social-media-services'],
    ['Aug 2023', 'Social Media Manager', 'مدير التواصل الاجتماعي', 'Elganiny Sport', 'sportswear-retailer'],
    ['Jul 2022', 'Digital Marketing Manager', 'مدير التسويق الرقمي', ar ? 'متجر سعودي' : 'Saudi e-commerce', ''],
    ['Feb 2020', 'Digital Marketing Specialist', 'أخصائي تسويق رقمي', ar ? 'عمل حر' : 'Freelance', ''],
  ];
  return <section className="career">
    <h2>{ar ? 'الخبرة المهنية' : 'Experience'}</h2>
    <p>{ar ? 'تواريخ بداية العمل. تزامنت المشاريع المستقلة مع عملي بدوام كامل.' : 'Start dates shown. Freelance engagements overlap with my full-time role at Viral.'}</p>
    {entries.map(([date,en,arabic,company,slug]) => <div key={date}>
      <bdi>{date}</bdi><strong>{ar ? arabic : en}</strong>
      {slug ? <Link to={'/work/' + slug}>{company} →</Link> : <span>{company}</span>}
    </div>)}
    <p>{ar ? 'جامعة طنطا، بكالوريوس العلوم في الكيمياء وعلم الحيوان، ٢٠١٨' : 'Tanta University · Chemistry and Zoology · 2018'}</p>
    <p>Udacity · Digital Marketing Professional (2022)<br/>LinkedIn · Certified Marketing Insider (2022)</p>
    <ProfileLinks ar={ar} />
  </section>;
}

export function Arabic() {
  return <div lang="ar" dir="rtl" className="aman-ar">
    <Cover ar />
    <Delivery ar />
    <section className="career">
      <h2>الجنايني سبورت</h2>
      <p>أدرت محتوى السوشيال ميديا وقدت تطوير المتجر الإلكتروني عشان العميل يقدر يشتري القطعة اللي شافها في الإعلان. زاد التفاعل العضوي بنسبة ٢٥٠٪، وساهم الشغل ده في زيادة المبيعات بنسبة ٧٠٪، بحسب النتائج اللي سجّلتها على لينكدإن.</p>
      <Link to="/work/sportswear-retailer">تفاصيل المشروع بالإنجليزية →</Link>
    </section>
    <Career ar />
  </div>;
}
