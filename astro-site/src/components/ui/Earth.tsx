import { Minus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { locationFor } from "../../lib/talks";

import type { Globe } from "cobe";

const rad = Math.PI / 180;
const facing = (lng: number) => 1.5 * Math.PI - lng * rad;
export function Earth({
  card,
  places,
  focus,
  onPick,
  onInteract,
}: {
  card: React.RefObject<HTMLDivElement | null>;
  places: string[];
  focus: string;
  onInteract: () => void;
  onPick: (place: string) => void;
}) {
  const selected = useRef({ lat: 0, lng: 0 });
  const pin = useRef<HTMLSpanElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [unavailable, setUnavailable] = useState(false);
  const globe = useRef<Globe | null>(null);
  const state = useRef({
    phi: facing(65),
    theta: 0.32,
    goal: facing(65),
    tilt: 0.32,
    drag: false,
    zoom: 1,
    targetZoom: 1,
    arriving: false,
  });
  const redraw = useRef(() => {});
  useEffect(() => {
    const container = host.current!;
    let disposed = false,
      frame = 0,
      last = 0,
      redrawTimer = 0;
    const s = state.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new ResizeObserver(() => redraw.current());
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "width:100%;height:100%;display:block";
    container.append(canvas);
    function draw(time: number) {
      frame = 0;
      if (!globe.current) return;
      const speed =
        reduced.matches || s.drag
          ? 1
          : 1 - Math.exp(-Math.min(time - last, 80) / 340);
      last = time;
      const delta = Math.atan2(
        Math.sin(s.goal - s.phi),
        Math.cos(s.goal - s.phi),
      );
      s.phi += delta * speed;
      s.theta += (s.tilt - s.theta) * speed;
      const distance = Math.hypot(delta, s.tilt - s.theta);
      if (s.arriving && distance < 0.035) s.arriving = false;
      const scale = s.arriving ? 0.9 : s.targetZoom;
      s.zoom += (scale - s.zoom) * speed;
      const size = container.clientWidth;
      // Project the selected city as the camera moves, including manual drags.
      if (pin.current && card.current) {
        const a = selected.current.lat * rad,
          b = s.phi - facing(selected.current.lng);
        const x = Math.cos(a) * Math.sin(b);
        const y =
          Math.sin(a) * Math.cos(s.theta) -
          Math.cos(a) * Math.cos(b) * Math.sin(s.theta);
        const depth =
          Math.sin(a) * Math.sin(s.theta) +
          Math.cos(a) * Math.cos(b) * Math.cos(s.theta);
        const dx = size * 0.4 * s.zoom * x,
          dy = -size * 0.4 * s.zoom * y;
        const start = container.getBoundingClientRect();
        const end = card.current.getBoundingClientRect();
        const length = end.left - start.left - start.width / 2 - dx;
        const rise =
          end.top + end.height / 2 - start.top - start.height / 2 - dy;
        Object.assign(pin.current.style, {
          opacity:
            depth > 0 && Math.max(Math.abs(dx), Math.abs(dy)) < size / 2
              ? "1"
              : "0",
          width: Math.hypot(length, rise) + "px",
          transform:
            "translate(" +
            dx +
            "px," +
            dy +
            "px) rotate(" +
            Math.atan2(rise, length) +
            "rad)",
        });
      }
      globe.current.update({
        scale: s.zoom,
        phi: s.phi,
        theta: s.theta,
        width: size,
        height: size,
      });
      if (
        speed < 1 &&
        (Math.abs(s.zoom - s.targetZoom) > 0.001 ||
          Math.abs(delta) > 0.0005 ||
          Math.abs(s.theta - s.tilt) > 0.0005)
      )
        redraw.current();
    }
    redraw.current = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    async function init() {
      try {
        const { default: create } = await import("cobe");
        if (disposed) return;
        const size = container.clientWidth;
        globe.current = create(canvas, {
          width: size,
          height: size,
          devicePixelRatio: Math.min(devicePixelRatio, 2),
          phi: s.phi,
          theta: s.theta,
          dark: 1,
          diffuse: 1.4,
          mapSamples: 22000,
          mapBrightness: 5,
          baseColor: [0.68, 0.7, 0.75],
          glowColor: [0.32, 0.34, 0.38],
          markerColor: [1, 0.76, 0.38],
          markerElevation: 0,
          markers: [],
        });
        if (!canvas.getContext("webgl2") && !canvas.getContext("webgl"))
          throw Error("WebGL unavailable");
        observer.observe(container);
        if (card.current) observer.observe(card.current);
        window.addEventListener("resize", redraw.current);
        redraw.current();
        // The land texture loads asynchronously.
        redrawTimer = window.setTimeout(redraw.current, 650);
        setReady(true);
      } catch {
        if (!disposed) setUnavailable(true);
      }
    }
    init();
    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener("resize", redraw.current);
      clearTimeout(redrawTimer);
      cancelAnimationFrame(frame);
      globe.current?.destroy();
      globe.current = null;
      container.replaceChildren();
    };
  }, [card]);
  const [ready, setReady] = useState(false);
  const key = places.join("|");
  useEffect(() => {
    const s = state.current;
    if (focus) {
      const loc = locationFor(focus);
      selected.current = loc;
      s.arriving = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      s.targetZoom = 1.18;
      s.goal = facing(loc.lng);
      s.tilt = loc.lat * rad;
    }
    globe.current?.update({
      markers: key
        ? key.split("|").map((place) => {
            const { lat, lng } = locationFor(place);
            return {
              location: [lat, lng] as [number, number],
              size: place === focus ? 0.068 : 0.04,
              color:
                place === focus
                  ? ([1, 0.71, 0.29] as [number, number, number])
                  : ([1, 0.64, 0.37] as [number, number, number]),
            };
          })
        : [],
    });
    redraw.current();
  }, [focus, key, ready]);
  function zoom(by: number) {
    onInteract();
    const s = state.current;
    s.arriving = false;
    s.targetZoom = Math.min(3.2, Math.max(0.85, s.targetZoom + by));
    redraw.current();
  }
  const drag = useRef({ x: 0, y: 0, phi: 0, theta: 0 });
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]">
      <div
        ref={host}
        aria-hidden="true"
        className="absolute inset-0 touch-pan-y cursor-grab active:cursor-grabbing"
        onPointerDown={(e) => {
          const s = state.current;
          onInteract();
          s.drag = true;
          s.arriving = false;
          drag.current = {
            x: e.clientX,
            y: e.clientY,
            phi: s.phi,
            theta: s.theta,
          };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const s = state.current;
          if (!s.drag) return;
          const start = drag.current;
          s.goal = start.phi + (e.clientX - start.x) * 0.008;
          s.tilt = Math.max(
            -1.25,
            Math.min(1.25, start.theta + (e.clientY - start.y) * 0.006),
          );
          redraw.current();
        }}
        onLostPointerCapture={() => {
          state.current.drag = false;
        }}
        onPointerUp={(e) => {
          const s = state.current;
          s.drag = false;
          if (
            Math.hypot(e.clientX - drag.current.x, e.clientY - drag.current.y) >
            6
          )
            return;
          const box = e.currentTarget.getBoundingClientRect();
          let closest = "",
            dist = 20;
          // Project geographic coordinates into COBE's orthographic view for picking.
          for (const place of places) {
            const { lat, lng } = locationFor(place),
              a = lat * rad,
              b = s.phi - facing(lng);
            const x = Math.cos(a) * Math.sin(b),
              y =
                Math.sin(a) * Math.cos(s.theta) -
                Math.cos(a) * Math.cos(b) * Math.sin(s.theta);
            if (
              Math.sin(a) * Math.sin(s.theta) +
                Math.cos(a) * Math.cos(b) * Math.cos(s.theta) <
              0
            )
              continue;
            const d = Math.hypot(
              box.left + box.width * (0.5 + 0.4 * s.zoom * x) - e.clientX,
              box.top + box.height * (0.5 - 0.4 * s.zoom * y) - e.clientY,
            );
            if (d < dist) {
              closest = place;
              dist = d;
            }
          }
          if (closest) onPick(closest);
        }}
      />
      {!unavailable && focus && (
        <span
          ref={pin}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 hidden h-px origin-left bg-white/50 lg:block"
        >
          <span className="absolute -top-3 -left-3 size-6 rounded-full border border-amber-200 bg-amber-300/20 shadow-[0_0_20px_#fbbf24]" />
        </span>
      )}
      {!unavailable && (
        <div className="absolute bottom-2 right-2 flex gap-1">
          {[-1, 1].map((d) => (
            <button
              type="button"
              className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/60 text-white hover:bg-black"
              key={d}
              onClick={() => zoom(0.5 * d)}
              aria-label={d === 1 ? "Zoom in" : "Zoom out"}
            >
              {d === 1 ? <Plus size={16} /> : <Minus size={16} />}
            </button>
          ))}
        </div>
      )}
      {unavailable && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <img
            alt="World map"
            src="/community-world.svg"
            className="invert opacity-50"
          />
        </div>
      )}
    </div>
  );
}
