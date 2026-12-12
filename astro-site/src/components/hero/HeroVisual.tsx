import { lazy, Suspense, useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import Particles from './Particles';

const HeroScene = lazy(() => import('./HeroScene'));

export default function HeroVisual() {
  const reducedMotion = useReducedMotion() ?? false;
  const [canLoadScene, setCanLoadScene] = useState(false);

  useEffect(() => {
    if (reducedMotion || window.innerWidth < 1024 || window.matchMedia('(pointer: coarse)').matches) return;
    const timer = window.setTimeout(() => setCanLoadScene(true), 400);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <div className="absolute inset-0 bg-background" aria-hidden="true">
      <div className="absolute left-[12%] top-[18%] h-56 w-56 rounded-full bg-bronze/15 blur-3xl" />
      <div className="absolute bottom-[10%] right-[12%] h-48 w-48 rounded-full bg-sage/40 blur-3xl" />
      <Particles />
      {canLoadScene && (
        <Suspense fallback={null}>
          <HeroScene reducedMotion={false} />
        </Suspense>
      )}
    </div>
  );
}
