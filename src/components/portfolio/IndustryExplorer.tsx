import { Link } from 'react-router-dom';
import { industries, projectBySlug } from '../../data/portfolio';
import { cases, projectTitle } from '../../data/arabic';
import Rich from './Rich';

const labels: Record<string, string> = {
  beauty: 'الجمال والشعر الطبيعي',
  fashion: 'الأزياء والحقائب والأحذية',
  sportswear: 'الملابس الرياضية',
  healthcare: 'الصحة والعلاج الطبيعي',
  pharmacy: 'الصيدليات والتجزئة',
  family: 'الأنشطة العائلية',
  hospitality: 'المطاعم والضيافة',
  services: 'الخدمات المحلية',
  internal: 'الأنظمة والأتمتة',
};

export default function IndustryExplorer({ ar }: { ar: boolean }) {
  return (
    <section className="sectors" id="expertise">
      <h2>{ar ? 'حسب القطاع' : 'By industry'}</h2>
      {industries.map((ind) => {
        const links = ind.links.map((slug) => projectBySlug.get(slug)!);
        return (
          <details key={ind.id} name="sectors">
            <summary>{ar ? labels[ind.id] : ind.name}</summary>
            <div>
              <p>{ar ? cases[ind.links[0]][1] : <Rich text={ind.challenge} />}</p>
              {!ar && <p>{ind.work.join(' · ')}</p>}
              {ar && <p>{cases[ind.links[0]][2]}</p>}
              <nav>
                {links.map((p) => (
                  <Link key={p.slug} to={(ar ? '/ar/work/' : '/work/') + p.slug}>
                    {projectTitle(p, ar)} {ar ? '←' : '→'}
                  </Link>
                ))}
              </nav>
            </div>
          </details>
        );
      })}
    </section>
  );
}
