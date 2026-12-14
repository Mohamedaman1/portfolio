import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { cases, capabilities, markets, categoryNames } from '../data/arabic';
import { contactLinks, projects, projectBySlug, whatsappNumber } from '../data/portfolio';
import { Career } from '../components/portfolio/Fieldwork';
import { portraitUrl } from '../lib/portrait';

export function ArabicCase() {
  const { slug = '' } = useParams();
  const project = projectBySlug.get(slug);
  useEffect(() => {
    document.title = (cases[slug]?.[0] ?? 'المشاريع') + ' | محمد أمان';
  }, [slug]);
  if (!project)
    return (
      <div className="archive">
        <Link to="/ar/work">العودة إلى المشاريع</Link>
      </div>
    );
  const [title, question, answer] = cases[slug];
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="archive story-ar">
      <Link to="/ar/work">→ كل المشاريع</Link>
      <h1>{title}</h1>
      <small>
        {markets[project.market]} / {categoryNames[project.category]} /{' '}
        {project.kind === 'concept' ? 'تصوّر قيد التطوير' : project.kind === 'story' ? 'دراسة حالة' : 'عمل مهني'}
      </small>
      <section>
        <h2>{question}</h2>
        <p>{answer}</p>
      </section>
      <section>
        <h2>مجالات العمل</h2>
        <p>{project.skills.map((s) => capabilities[s]).join('، ')}</p>
      </section>
      {project.related?.map((key) => (
        <Link className="archive-row" key={key} to={'/ar/work/' + key}>
          {cases[key][0]} ←
        </Link>
      ))}
      <Link className="archive-row" to={'/ar/work/' + next.slug}>
        التالي · {cases[next.slug][0]} ←
      </Link>
    </article>
  );
}

export function ArabicAbout() {
  return (
    <div className="edition">
      <section className="archive spread">
        <div>
          <h1>محمد أمان</h1>
          <p>
            أعمل من طنطا مع فرق في مصر والسعودية والإمارات. في ڤايرال، أراجع مع فريق المحتوى ما يسمعه فريق المبيعات
            كل يوم. أحيانًا تكون إجابة سؤال عن المقاس أو التوصيل هي أفضل بداية للفيديو القادم.
          </p>
          <Link to="/ar/#network">استكشف خريطة المشاريع ←</Link>
        </div>
        <img src={portraitUrl} alt="محمد أمان" />
      </section>
      <Career ar />
    </div>
  );
}

const messages = [
  ['متجر إلكتروني', 'أهلًا محمد، عندي متجر إلكتروني ومحتاج أراجع خطوات الشراء ومعدل التحويل.'],
  ['حملة إعلانية', 'أهلًا محمد، محتاج نتكلم عن تخطيط حملة إعلانية وميزانيتها.'],
  ['محتوى وتصوير', 'أهلًا محمد، بدوّر على اتجاه إبداعي جديد لتصوير المنتجات.'],
  ['فرصة عمل', 'أهلًا محمد، حابب نتكلم عن فرصة عمل مع فريقنا.'],
];
export function ArabicContact() {
  const [topic, setTopic] = useState(messages[0]);
  return (
    <div className="archive story-ar">
      <h1>نتكلّم؟</h1>
      <h2>اختار موضوع الرسالة</h2>
      <div className="archive-tools">
        {messages.map((item) => (
          <button key={item[0]} aria-pressed={topic === item} onClick={() => setTopic(item)}>
            {item[0]}
          </button>
        ))}
      </div>
      <section>
        <p>{topic[1]}</p>
        <a
          href={'https://wa.me/' + whatsappNumber + '?text=' + encodeURIComponent(topic[1])}
          target="_blank"
          rel="noreferrer"
        >
          افتح الرسالة على واتساب ←
        </a>
      </section>
      {contactLinks.map((link) => (
        <a className="archive-row" href={link.href} key={link.label}>
          <bdi>{link.value}</bdi>
        </a>
      ))}
    </div>
  );
}

export function ArabicPrivacy() {
  return (
    <article className="archive story-ar">
      <h1>الخصوصية</h1>
      <h2>ما الذي يُحفظ أثناء التصفح؟</h2>
      <p>
        الموقع لا يطلب تسجيل حساب ولا يستخدم ملفات تعريف الارتباط أو أدوات تتبّع الإعلانات. يتذكر المتصفح أن المقدمة
        ظهرت خلال جلسة التصفح فقط. الخطوط والصور مستضافة مع الموقع.
      </p>
      <h2>الاستضافة والروابط</h2>
      <p>
        تستضيف صفحات غيت هب الموقع ويدير مسجّل النطاق عنوانه. قد يعالج مزوّدو الخدمة بيانات تقنية مثل عنوان الإنترنت
        والصفحات المطلوبة في سجلاتهم الخاصة. تخضع الروابط الخارجية لسياسات تلك الخدمات.
      </p>
      <h2>التواصل</h2>
      <p>
        يتكوّن نص واتساب في متصفحك ويفتح كمسوّدة عند الضغط على الرابط. أستخدم ما ترسله للرد ومناقشة العمل. لمراجعة
        رسائلك أو حذفها أو طلب تعديل وصف مشروع، <Link to="/ar/contact">تواصل معي</Link>.
      </p>
      <Link to="/privacy">السياسة الكاملة بالإنجليزية</Link>
    </article>
  );
}
