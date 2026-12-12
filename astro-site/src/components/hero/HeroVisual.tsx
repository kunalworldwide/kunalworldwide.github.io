import { lazy, Suspense } from 'react';
import { useReducedMotion } from 'motion/react';
import Particles from './Particles';

const HeroScene = lazy(() => import('./HeroScene'));

export default function HeroVisual() {
  const reducedMotion = useReducedMotion() ?? false;
  return (
    <div className="absolute inset-0" aria-hidden="true">
      <div className="absolute left-[12%] top-[18%] h-56 w-56 rounded-full bg-bronze/15 blur-3xl" />
      <div className="absolute bottom-[10%] right-[12%] h-48 w-48 rounded-full bg-sage/40 blur-3xl" />
      <Particles />
      <Suspense fallback={null}>
        <HeroScene reducedMotion={reducedMotion} />
      </Suspense>
    </div>
  );
}
