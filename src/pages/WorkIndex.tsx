import { Link, useSearchParams } from 'react-router-dom';
import { categories, projects } from '../data/portfolio';
import { cases, categoryNames, markets, projectTitle } from '../data/arabic';

export default function WorkIndex({ ar = false }: { ar?: boolean }) {
  const [params, setParams] = useSearchParams();
  const filter = categories.find((c) => c === params.get('category'));
  const query = params.get('q') ?? '';
  function update(key: string, value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  }
  const shown = projects.filter(
    (p) =>
      (!filter || p.category === filter) &&
      [p.name, p.alias, p.summary, p.market, p.sector, p.role, p.status, ...cases[p.slug], markets[p.market]]
        .join(' ')
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="archive">
      <h1>{ar ? 'المشاريع' : 'Work index'}</h1>
      <div className="archive-tools">
        <button aria-pressed={!filter} onClick={() => update('category', '')}>
          {ar ? 'الكل' : 'All'}
        </button>
        {categories.map((c) => (
          <button key={c} aria-pressed={filter === c} onClick={() => update('category', c)}>
            {ar ? categoryNames[c] : c}
          </button>
        ))}
        <input
          aria-label={ar ? 'بحث' : 'Search'}
          type="search"
          value={query}
          placeholder={ar ? 'ابحث في المشاريع' : 'Search projects'}
          onChange={(e) => update('q', e.target.value)}
        />
      </div>
      <p aria-live="polite">
        {shown.length} / {projects.length}
      </p>
      {shown.map((p) => (
        <Link className="archive-row" key={p.slug} to={(ar ? '/ar/work/' : '/work/') + p.slug}>
          <strong>{projectTitle(p, ar)}</strong>
          <span>{ar ? categoryNames[p.category] : p.category}</span>
          <span>{ar ? markets[p.market] : p.market}</span>
          <b>{ar ? '←' : '→'}</b>
        </Link>
      ))}
      {!shown.length && (
        <button onClick={() => setParams({})}>{ar ? 'مسح البحث والفلاتر' : 'Clear search and filters'}</button>
      )}
    </div>
  );
}
