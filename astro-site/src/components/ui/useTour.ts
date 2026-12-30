import { useEffect, useRef, useState } from 'react';

export function useTour(ids: string[]) {
  const container = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('');
  const [playing, play] = useState(false);
  const [visible, setVisible] = useState(false);
  const index = Math.max(0, ids.indexOf(active));
  const key = ids.join('|');
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => play(!media.matches);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(container.current!);
    sync();
    media.addEventListener('change', sync);
    return () => {
      observer.disconnect();
      media.removeEventListener('change', sync);
    };
  }, []);
  useEffect(() => {
    if (!playing || !visible || !key) return;
    const stops = key.split('|');
    if (stops.length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden)
        setActive(
          (current) =>
            stops[(Math.max(0, stops.indexOf(current)) + 1) % stops.length],
        );
    }, 6500);
    return () => clearInterval(timer);
  }, [key, playing, visible]);
  const stop = () => play(false);
  return {
    container,
    index,
    playing: playing && ids.length > 1,
    stop,
    toggle: () => play((p) => !p),
    choose: (i: number) => {
      stop();
      setActive(ids[i]);
    },
  };
}
