import { useState } from 'react';
export default function PhotoIndex({
  items,
}: {
  items: { src: string; title: string; note: string }[];
}) {
  const [active, set] = useState(0);
  const entry = items[active];
  return (
    <div className="grid items-center gap-7 lg:grid-cols-[.95fr_1.2fr] lg:gap-14">
      <div>
        {items.map(({ title, note }, i) => (
          <button
            key={title}
            className="flex w-full cursor-pointer items-baseline gap-5 border-t border-border py-5 text-left hover:text-primary aria-pressed:text-primary"
            onClick={() => set(i)}
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') set(i);
            }}
            onFocus={() => set(i)}
            aria-pressed={active === i}
          >
            <span className="font-mono text-xs">0{i + 1}</span>
            <span className="flex-1">
              <span className="font-display text-2xl">{title}</span>
              <span className="mt-1 block text-sm text-muted">{note}</span>
            </span>
            <span aria-hidden="true">{i === active ? '●' : '○'}</span>
          </button>
        ))}
      </div>
      <figure className="relative overflow-hidden rounded-3xl bg-foreground">
        <img
          key={entry.src}
          className="aspect-[4/3] w-full object-cover motion-safe:animate-[lens-in_.35s_ease-out]"
          loading="lazy"
          src={entry.src}
          alt={entry.title}
        />
        <figcaption className="absolute inset-x-0 bottom-0 flex items-center gap-2 bg-gradient-to-t from-black/85 to-transparent p-5 pt-12 text-white">
          <span className="mr-auto font-mono text-xs" aria-live="polite">
            0{active + 1} / 0{items.length}
          </span>
          {[-1, 1].map((d) => (
            <button
              key={d}
              aria-label={d < 0 ? 'Previous photograph' : 'Next photograph'}
              onClick={() => set((active + d + items.length) % items.length)}
              className="size-11 cursor-pointer rounded-full border border-white/60 bg-black/30"
            >
              {d < 0 ? '←' : '→'}
            </button>
          ))}
        </figcaption>
      </figure>
    </div>
  );
}
