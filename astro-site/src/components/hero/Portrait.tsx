import { useEffect, useRef, useState } from 'react';

// Coordinates in each portrait at 1000px wide. Keep lids and glasses fixed.
type Eye = { x: number; y: number; r: number; lid: string };
const eyes: Record<string, Eye[]> = {
  studio: [
    {
      x: 387,
      y: 479,
      r: 20,
      lid: 'M342 485 Q384 447 439 486 Q400 500 342 485Z',
    },
    {
      x: 599,
      y: 489,
      r: 20,
      lid: 'M548 493 Q599 448 645 503 Q592 510 548 493Z',
    },
  ],
  digital: [
    {
      x: 397,
      y: 478,
      r: 23,
      lid: 'M349 485 Q392 437 447 489 Q395 503 349 485Z',
    },
    {
      x: 614,
      y: 481,
      r: 23,
      lid: 'M563 491 Q613 433 662 493 Q611 507 563 491Z',
    },
  ],
};

function Gaze({ mode }: { mode: string }) {
  const image = useRef<HTMLImageElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const img = image.current!,
      canvas = overlay.current!;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const studio = img.closest('.studio');
    const pivot = img.parentElement!;
    pivot.style.transformOrigin = '50% 72%';
    let neckX = 0,
      neckY = 0,
      rest = 0,
      blinkTimer = 0,
      blinkStart = -1,
      last = 0;
    const digital = mode === 'digital';
    let frame = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0;
    const masks = eyes[mode].map((eye) => ({
      ...eye,
      path: new Path2D(eye.lid),
    }));
    function paint(c: CanvasRenderingContext2D, blink = 0) {
      c.clearRect(0, 0, canvas.width, canvas.height);
      if (!img.naturalWidth || motion.matches || (!x && !y && !blink)) return;
      const scale = img.naturalWidth / 1000;
      for (const eye of masks) {
        const { x: cx, y: cy, r } = eye;
        c.save();
        c.clip(eye.path);
        c.globalAlpha = Math.min(1, Math.hypot(x, y) * 3);
        const white = c.createRadialGradient(cx, cy + 8, 2, cx, cy + 8, 52);
        white.addColorStop(0, digital ? '#f4e4d8' : '#b6a6a2');
        white.addColorStop(0.68, digital ? '#d4bdb0' : '#948585');
        white.addColorStop(1, '#402522');
        c.fillStyle = white;
        c.fillRect(cx - 65, cy - 40, 130, 80);
        const px = cx + x * (digital ? 8 : 7),
          py = cy + y * 3;
        c.save();
        c.beginPath();
        c.arc(px, py, r, 0, Math.PI * 2);
        c.clip();
        c.fillStyle = '#211716';
        c.fillRect(px - r, py - r, r * 2, r * 2);
        // Carry the photographed pupil and catchlight together, excluding the lash line.
        const top = digital ? 15 : 11,
          bottom = digital ? 16 : 12;
        c.drawImage(
          img,
          (cx - r) * scale,
          (cy - top) * scale,
          2 * r * scale,
          (top + bottom) * scale,
          px - r,
          py - top,
          2 * r,
          top + bottom,
        );
        c.restore();
        const shadow = c.createLinearGradient(0, cy - 16, 0, cy + 18);
        shadow.addColorStop(0, '#170e0beb');
        shadow.addColorStop(0.58, '#1d0f0910');
        shadow.addColorStop(1, '#30170f4a');
        c.fillStyle = shadow;
        c.fillRect(cx - 65, cy - 40, 130, 80);
        if (blink > 0) {
          c.globalAlpha = 1;
          const edge = cy - 22 + blink * 43;
          const lid = c.createLinearGradient(cx, cy - 24, cx, edge + 5);
          lid.addColorStop(0, '#41251f');
          lid.addColorStop(0.8, digital ? '#a46244' : '#8c523b');
          lid.addColorStop(1, '#381e19');
          c.beginPath();
          c.moveTo(cx - 60, cy - 32);
          c.lineTo(cx + 60, cy - 32);
          c.lineTo(cx + 60, edge - 6);
          c.quadraticCurveTo(cx, edge + 7, cx - 60, edge - 6);
          c.closePath();
          c.fillStyle = lid;
          c.fill();
          c.strokeStyle = '#281512';
          c.lineWidth = 3;
          c.stroke();
        }
        c.restore();
      }
    }
    function scheduleBlink() {
      clearTimeout(blinkTimer);
      if (motion.matches) return;
      blinkTimer = window.setTimeout(
        () => {
          if (
            !document.hidden &&
            !studio?.classList.contains('paused') &&
            img.getBoundingClientRect().bottom > 0
          ) {
            blinkStart = performance.now();
            start();
          }
          scheduleBlink();
        },
        3800 + Math.random() * 2900,
      );
    }
    function tick(now: number) {
      frame = 0;
      if (studio?.classList.contains('paused') || motion.matches) return;
      const dt = Math.min(50, now - last);
      last = now;
      const gaze = 1 - Math.exp(-dt / 94),
        follow = 1 - Math.exp(-dt / 245);
      x += (tx - x) * gaze;
      y += (ty - y) * gaze;
      neckX += (tx - neckX) * follow;
      neckY += (ty - neckY) * follow;
      pivot.style.transform =
        'perspective(1050px) rotateY(' +
        neckX * 3.5 +
        'deg) rotateX(' +
        -neckY * 1.8 +
        'deg) rotateZ(' +
        neckX * 0.95 +
        'deg)';
      const elapsed = now - blinkStart;
      const blink =
        blinkStart < 0
          ? 0
          : Math.max(0, Math.min(elapsed / 87, (235 - elapsed) / 148));
      if (elapsed >= 235) blinkStart = -1;
      if (blinkStart >= 0 || Math.hypot(tx - neckX, ty - neckY) > 0.002)
        start();
      else {
        x = tx;
        y = ty;
      }
      paint(ctx!, blink);
    }
    function start() {
      if (!frame) frame = requestAnimationFrame(tick);
    }
    function move(e: PointerEvent) {
      if (motion.matches || studio?.classList.contains('paused')) return;
      const rect = img.getBoundingClientRect();
      if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) return;
      const dx = e.clientX - rect.left - rect.width * 0.5,
        dy = e.clientY - rect.top - rect.width * 0.48;
      const length = Math.hypot(dx, dy, rect.width * 0.48);
      clearTimeout(rest);
      rest = window.setTimeout(center, 1650);
      tx = dx / length;
      ty = dy / length;
      start();
    }
    function center() {
      tx = ty = 0;
      start();
    }
    function clear() {
      cancelAnimationFrame(frame);
      frame = x = y = tx = ty = neckX = neckY = 0;
      blinkStart = -1;
      pivot.style.transform = '';
      scheduleBlink();
      paint(ctx!);
    }
    scheduleBlink();
    const pause = new MutationObserver(() => {
      if (studio?.classList.contains('paused')) {
        blinkStart = -1;
        paint(ctx!);
      } else center();
    });
    if (studio)
      pause.observe(studio, { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerdown', move);
    document.addEventListener('pointerleave', center);
    window.addEventListener('blur', center);
    motion.addEventListener('change', clear);
    img.addEventListener('load', start);
    return () => {
      cancelAnimationFrame(frame);
      pause.disconnect();
      clearTimeout(rest);
      clearTimeout(blinkTimer);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerdown', move);
      document.removeEventListener('pointerleave', center);
      window.removeEventListener('blur', center);
      motion.removeEventListener('change', clear);
      img.removeEventListener('load', start);
    };
  }, [mode]);
  return (
    <div className="absolute top-0 left-[10.5%] w-[79%]">
      <img
        ref={image}
        className="block w-full h-auto"
        src={'/kunal-' + mode + '.webp'}
        alt=""
        draggable={false}
      />
      <canvas
        ref={overlay}
        aria-hidden="true"
        width={1000}
        height={600}
        className="absolute top-0 left-0 w-full h-auto pointer-events-none"
      />
    </div>
  );
}
export default function Portrait({
  greeting = false,
  lost = false,
}: {
  greeting?: boolean;
  lost?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [digital, setDigital] = useState(greeting || lost);
  useEffect(() => {
    const hero = root.current?.closest('.studio');
    if (!hero) return;
    const sync = () =>
      setDigital(hero.getAttribute('data-character') === 'digital');
    const observer = new MutationObserver(sync);
    observer.observe(hero, {
      attributes: true,
      attributeFilter: ['data-character'],
    });
    sync();
    return () => observer.disconnect();
  }, []);
  const mode = digital ? 'digital' : 'studio';
  return (
    <div
      ref={root}
      role="img"
      aria-label={digital ? 'Kunal Das, digital avatar' : 'Kunal Das, portrait'}
      className={'absolute inset-0 ' + (lost ? 'rotate-6' : '')}
    >
      <Gaze key={mode} mode={mode} />
    </div>
  );
}
