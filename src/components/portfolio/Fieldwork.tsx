import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contactLinks } from '../../data/portfolio';

export function ProfileLinks({ ar = false }) {
  return (
    <div className="profile-links">
      <a href="/Mohamed-Aman-CV.pdf" download>
        {ar ? 'تحميل السيرة الذاتية' : 'Download CV'} ↓
      </a>
      {contactLinks
        .filter((link) => ['LinkedIn', 'Email'].includes(link.label))
        .map((link) => (
          <a key={link.label} href={link.href}>
            {ar ? (link.label === 'Email' ? 'راسلني' : 'لينكدإن') : link.label}
          </a>
        ))}
    </div>
  );
}

export function Delivery({ ar = false }) {
  const [delivered, setDelivered] = useState(75);
  const cost = (3000 / delivered).toLocaleString(ar ? 'ar-EG' : 'en-US', { maximumFractionDigits: 2 });
  return (
    <section className="delivery" id="delivery">
      <div>
        <p className="gold">
          {ar ? 'مثال افتراضي · الدفع عند الاستلام' : 'Cash on delivery / Illustrative figures'}
        </p>
        <h2>{ar ? 'إمتى الطلب بـ٣٠ ريال يكلّف ٤٠؟' : 'When does a 30 SAR order cost 40?'}</h2>
        <p>
          {ar
            ? 'صرفنا ٣٠٠٠ ريال على الإعلانات وجالنا ١٠٠ طلب. حرّك المؤشر لتغيير عدد الطلبات اللي وصلت. الحساب يشمل تكلفة الإعلان فقط.'
            : 'Spend 3,000 SAR on ads and take 100 orders. Move the slider to change how many reach the customer. The figure covers ad spend alone.'}
        </p>
      </div>
      <div>
        <output htmlFor="orders" dir="ltr">
          {cost} SAR
        </output>
        <p>{ar ? 'تكلفة الإعلان لكل طلب تم تسليمه' : 'Ad spend per delivered order'}</p>
        <div className="receipts" aria-hidden="true">
          {Array.from({ length: 100 }, (_, i) => (
            <i className={i < delivered ? 'sent' : ''} key={i} />
          ))}
        </div>
        <label htmlFor="orders">
          {ar ? 'طلبات تم تسليمها' : 'Delivered orders'} <bdi>{delivered} / 100</bdi>
        </label>
        <input
          id="orders"
          type="range"
          min="1"
          max="100"
          value={delivered}
          onChange={(event) => setDelivered(event.currentTarget.valueAsNumber)}
        />
        <Link className="gold" to={(ar ? '/ar' : '') + '/work/whatsapp-order-automation'}>
          {ar ? 'تصميم مسار الطلبات' : 'See the WhatsApp order workflow'} →
        </Link>
      </div>
    </section>
  );
}

export function Career({ ar = false }) {
  const entries = [
    [
      ar ? 'يونيو ٢٠٢٥' : 'Jun 2025',
      'Marketing Manager',
      'مدير التسويق',
      ar ? 'ڤايرال للخدمات التسويقية' : 'Viral Social Media Services',
      'viral-social-media-services',
    ],
    [
      ar ? 'أغسطس ٢٠٢٣' : 'Aug 2023',
      'Social Media Manager',
      'مدير التواصل الاجتماعي',
      ar ? 'الجنايني سبورت' : 'Elganiny Sport',
      'sportswear-retailer',
    ],
    [
      ar ? 'يوليو ٢٠٢٢' : 'Jul 2022',
      'Digital Marketing Manager',
      'مدير التسويق الرقمي',
      ar ? 'متجر سعودي' : 'Saudi e-commerce',
      '',
    ],
    [
      ar ? 'فبراير ٢٠٢٠' : 'Feb 2020',
      'Digital Marketing Specialist',
      'أخصائي تسويق رقمي',
      ar ? 'عمل حر' : 'Freelance',
      '',
    ],
  ];
  return (
    <section className="career">
      <h2>{ar ? 'الخبرة المهنية' : 'Experience'}</h2>
      <p>
        {ar
          ? 'تواريخ بداية العمل. تزامنت المشاريع المستقلة مع عملي بدوام كامل.'
          : 'Start dates shown. Freelance engagements overlap with my full-time role at Viral.'}
      </p>
      {entries.map(([date, en, arabic, company, slug]) => (
        <div key={date}>
          <bdi>{date}</bdi>
          <strong>{ar ? arabic : en}</strong>
          {slug ? <Link to={(ar ? '/ar/work/' : '/work/') + slug}>{company} →</Link> : <span>{company}</span>}
        </div>
      ))}
      <p>
        {ar
          ? 'جامعة طنطا، بكالوريوس العلوم في الكيمياء وعلم الحيوان، ٢٠١٨'
          : 'Tanta University · Chemistry and Zoology · 2018'}
      </p>
      <p>
        Udacity · Digital Marketing Professional (2022)
        <br />
        LinkedIn · Certified Marketing Insider (2022)
      </p>
      <ProfileLinks ar={ar} />
    </section>
  );
}
