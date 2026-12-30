import { useRef } from "react";
import CityArt from "./CityArt";
import { ArrowUpRight } from "lucide-react";
import { Earth } from "../ui/Earth";
import { useTour } from "../ui/useTour";
import { formatDate } from "../../lib/format";
import type { TalkData } from "./types";
export default function SessionGlobe({
  talks,
  onPick,
}: {
  talks: TalkData[];
  onPick: (place: string) => void;
}) {
  // Interleave locations so a city with many talks doesn't dominate the tour.
  const card = useRef<HTMLDivElement>(null);
  const groups = new Map<string, TalkData[]>();
  for (const t of talks) {
    if (!groups.has(t.location)) groups.set(t.location, []);
    groups.get(t.location)!.push(t);
  }
  const order = Array.from(groups.values())
    .flatMap((group) => group.map((t, round) => ({ id: t.id, round })))
    .sort((a, b) => a.round - b.round);
  const {
    container,
    playing,
    toggle,
    stop,
    choose,
    index: stopIndex,
  } = useTour(order.map((t) => t.id));
  const id = order[stopIndex]?.id;
  const select = (value: string) =>
    choose(order.findIndex((t) => t.id === value));
  const index = Math.max(
    0,
    talks.findIndex((t) => t.id === id),
  );
  const talk = talks[index];
  const places = [...new Set(talks.map((t) => t.location))];
  return (
    <div
      ref={container}
      className="relative grid min-w-0 items-center overflow-hidden rounded-3xl bg-[#0b0c10] px-4 py-6 lg:grid-cols-[minmax(0,680px)_minmax(0,720px)] lg:justify-center lg:px-[4%] text-[#f8f7f2]"
    >
      <Earth
        card={card}
        onInteract={stop}
        places={places}
        focus={talk?.location ?? ""}
        onPick={onPick}
      />
      <div ref={card} className="relative min-w-0">
        <div className="flex items-center justify-between pb-1 lg:absolute lg:bottom-full lg:w-full text-xs font-mono text-[#a5dbce]">
          <span>
            {places.length} {places.length === 1 ? "location" : "locations"}
          </span>
          <button
            className="cursor-pointer rounded-full border border-white/30 px-3 py-2"
            onClick={toggle}
            disabled={talks.length < 2}
          >
            {playing ? "Pause tour" : "Play tour"}
          </button>
        </div>
        {talk ? (
          <div className="relative my-5 lg:before:absolute lg:before:-left-1 lg:before:top-1/2 lg:before:size-2 lg:before:-translate-y-1/2 lg:before:rounded-full lg:before:border lg:before:bg-black bg-linear-to-br from-[#14242d] to-[#103d3b] flex items-center justify-between gap-3 rounded-2xl border border-white/15 px-3 pt-7 pb-28 xl:px-6">
            <CityArt place={talk.location} />
            <button
              aria-label="Previous session"
              disabled={talks.length < 2}
              className="size-9 shrink-0 cursor-pointer rounded-full border border-white/30 disabled:opacity-30"
              onClick={() =>
                select(order[(stopIndex + talks.length - 1) % talks.length].id)
              }
            >
              ←
            </button>
            <div
              className="min-w-0 flex-1 text-left"
              aria-live={playing ? "off" : "polite"}
            >
              <p className="font-mono text-xs text-[#a5dbce]">
                {stopIndex + 1}/{talks.length} · {talk.location} ·{" "}
                {formatDate(talk.date)}
              </p>
              <a
                className="mt-2 block font-display text-xl leading-snug xl:text-2xl hover:underline"
                onFocus={stop}
                onMouseEnter={stop}
                href={"/talks/" + talk.id + "/"}
              >
                {talk.title}{" "}
                <ArrowUpRight size={17} className="inline" aria-hidden="true" />
              </a>
              <p className="mt-4 text-sm text-[#c1cfce]">{talk.event}</p>
            </div>
            <button
              aria-label="Next session"
              disabled={talks.length < 2}
              className="size-9 shrink-0 cursor-pointer rounded-full border border-white/30 disabled:opacity-30"
              onClick={() => select(order[(stopIndex + 1) % talks.length].id)}
            >
              →
            </button>
          </div>
        ) : (
          <p className="mb-8 text-center">No matches. Try another filter.</p>
        )}
      </div>
    </div>
  );
}
