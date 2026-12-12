import { lazy, Suspense, useEffect, useState } from 'react';
import type { TalkData, TalkView } from './types';

const TalksMap = lazy(() => import('./TalksMap'));

interface Props {
  talks: TalkData[];
  years: string[];
  categories: string[];
}

export default function TalkFilters({ talks, years, categories }: Props) {
  const [year, setYear] = useState('');
  const [category, setCategory] = useState('');
  const [location, setLocation] = useState('');
  const [hasVideo, setHasVideo] = useState(false);
  const [hasSlides, setHasSlides] = useState(false);
  const [view, setView] = useState<TalkView>('grid');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setYear(params.get('year') ?? '');
    setCategory(params.get('cat') ?? '');
    setLocation(params.get('location') ?? '');
    setHasVideo(params.get('video') === '1');
    setHasSlides(params.get('slides') === '1');
    const requestedView = params.get('view');
    if (requestedView === 'grid' || requestedView === 'timeline' || requestedView === 'map') setView(requestedView);
  }, []);

  const visibleTalks = talks.filter((talk) =>
    (!year || talk.date.startsWith(year))
    && (!category || talk.categories.includes(category))
    && (!location || talk.location === location)
    && (!hasVideo || Boolean(talk.video))
    && (!hasSlides || Boolean(talk.slides)),
  );

  useEffect(() => {
    document.querySelectorAll<HTMLElement>('[data-talk-card]').forEach((card) => {
      const matches = visibleTalks.some((talk) => talk.id === card.dataset.talkId);
      card.hidden = !matches;
    });
    const results = document.getElementById('talk-results');
    if (results) results.dataset.view = view;
    const count = document.getElementById('talk-result-count');
    if (count) count.textContent = `${visibleTalks.length} ${visibleTalks.length === 1 ? 'session' : 'sessions'} found`;
    const empty = document.getElementById('talk-empty');
    if (empty) empty.hidden = visibleTalks.length > 0 || view === 'map';

    const params = new URLSearchParams();
    if (year) params.set('year', year);
    if (category) params.set('cat', category);
    if (location) params.set('location', location);
    if (hasVideo) params.set('video', '1');
    if (hasSlides) params.set('slides', '1');
    if (view !== 'grid') params.set('view', view);
    window.history.replaceState({}, '', `${window.location.pathname}${params.size ? `?${params}` : ''}${window.location.hash}`);
  }, [visibleTalks, year, category, location, hasVideo, hasSlides, view]);

  const reset = () => {
    setYear('');
    setCategory('');
    setLocation('');
    setHasVideo(false);
    setHasSlides(false);
    setView('grid');
  };
  const selectClass = 'rounded-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-primary';

  return (
    <>
      <div className="mb-7 flex flex-col gap-5 rounded-2xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm text-muted">Year
            <select className={selectClass} value={year} onChange={(event) => setYear(event.target.value)} aria-label="Filter by year">
              <option value="">All years</option>{years.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">Topic
            <select className={selectClass} value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filter by topic">
              <option value="">All topics</option>{categories.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-[#8c5a2b]" checked={hasVideo} onChange={(event) => setHasVideo(event.target.checked)} />Has video</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="size-4 accent-[#8c5a2b]" checked={hasSlides} onChange={(event) => setHasSlides(event.target.checked)} />Has slides</label>
          <button onClick={reset} className="ml-auto text-sm text-primary underline">Reset</button>
        </div>
        <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4">
          <div className="flex gap-1" aria-label="Talk view">
            {(['grid', 'timeline', 'map'] as TalkView[]).map((item) => (
              <button type="button" key={item} onClick={() => setView(item)} aria-pressed={view === item} className={`rounded-full px-4 py-2 text-sm capitalize font-medium ${view === item ? 'bg-primary text-cornsilk dark:text-sage-ink' : 'text-muted hover:bg-surface-2'}`}>{item}</button>
            ))}
          </div>
          <span id="talk-result-count" className="ml-auto font-mono text-xs text-muted" aria-live="polite">{talks.length} sessions found</span>
        </div>
      </div>
      {location && <p className="mb-5 text-sm text-muted">Location: <strong>{location}</strong> <button onClick={() => setLocation('')} className="ml-2 text-primary underline">Clear</button></p>}
      {view === 'map' && <Suspense fallback={<div className="grid h-[520px] place-items-center rounded-2xl border border-border bg-surface text-sm text-muted">Loading map…</div>}><TalksMap talks={visibleTalks} selectedLocation={location} onLocationClick={setLocation} /></Suspense>}
    </>
  );
}
