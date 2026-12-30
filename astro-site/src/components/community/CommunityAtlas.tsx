import { ChevronLeft, ChevronRight, ArrowDownRight } from "lucide-react";

import { useTour } from "../ui/useTour";
import { communities } from "../../data/communities";
import { locationFor } from "../../lib/talks";

const stops = [
  {
    place: "Mumbai, India",
    events: ["KubeAuto Day", "KubeCon"],
    note: "I helped organise KubeAuto Day Mumbai, bringing engineers together to compare how they automate Kubernetes operations.",
    session: "kubeauto-day-mumbai",
  },
  {
    place: "Yokohama, Japan",
    events: ["KubeAuto Day", "KubeCon"],
    note: "At KubeAuto Day Japan I showed how Kimchi routes coding tasks across models. My KubeCon session explored scaling beyond a single cluster.",
    session: "building-with-kimchi-kubeauto-day-japan-2026",
  },
  {
    place: "Salt Lake City, USA",
    events: ["KubeAuto Day", "KubeCon"],
    note: "Two stops on the North American cloud-native circuit, connecting Kubernetes users, maintainers and automation teams.",
  },
  {
    place: "Hyderabad, India",
    events: ["KubeCon"],
    note: "KubeCon brings India’s cloud-native community together with maintainers and contributors from around the world.",
  },
  {
    place: "Bengaluru, India",
    events: [],
    note: "I work with local organisers on hands-on sessions, meetups and conferences for cloud and platform engineers.",
  },
  {
    place: "Kolkata, India",
    events: [],
    note: "Our local chapter gives engineers in eastern India a place to share Kubernetes projects and meet other contributors.",
  },
];
const places = stops.map((s) => s.place);
const nav =
  "grid size-10 cursor-pointer place-items-center rounded-full border border-white/25 hover:bg-white/10";
export default function CommunityAtlas({
  photos,
}: {
  photos: { src: string; alt: string }[];
}) {
  const { container, index, playing, toggle, stop, choose } = useTour(places);
  const current = stops[index];
  const city = locationFor(current.place).name;
  return (
    <div
      ref={container}
      aria-label="Community tour"
      role="region"
      className="grid items-center gap-4 overflow-hidden rounded-3xl bg-[#091b21] px-4 py-6 text-white sm:px-8 lg:grid-cols-[1.45fr_1fr] lg:gap-10 lg:p-10"
    >
      <div className="min-w-0">
        <div className="relative aspect-[2]">
          <img
            src="/community-world.svg"
            alt="World map"
            className="w-full invert opacity-40"
          />
          {places.map((place, i) => {
            const { lat, lng } = locationFor(place);
            return (
              <button
                key={place}
                aria-label={"Explore " + place}
                onClick={() => choose(i)}
                style={{
                  left: (180 + lng) / 3.6 + "%",
                  top: (90 - lat) / 1.8 + "%",
                }}
                className={
                  "absolute size-2 -translate-1/2 rounded-full " +
                  (i === index
                    ? "z-10 bg-amber-300 ring-8 ring-amber-300/30 shadow-[0_0_20px_orange]"
                    : "bg-teal-200")
                }
              />
            );
          })}
        </div>
        <div className="relative grid grid-cols-3 gap-2">
          {[0, 1, 2].map((offset) => {
            const photo = photos[(index * 2 + offset) % photos.length];
            return (
              <img
                key={photo.src}
                {...photo}
                className="aspect-[4/3] w-full rounded-xl object-cover motion-safe:animate-[albumIn_.55s_ease-out]"
              />
            );
          })}
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-xs text-[#b2d6cd]">
          <span>Community album</span>
          <button
            className="cursor-pointer rounded-full border border-white/30 px-4 py-2"
            onClick={toggle}
          >
            {playing ? "Pause tour" : "Play tour"}
          </button>
        </div>
      </div>
      <div className="min-w-0">
        <div className="mb-5 flex flex-wrap gap-2">
          {places.map((p, i) => (
            <button
              key={p}
              className="cursor-pointer rounded-full border border-white/25 px-3 py-2 text-sm hover:border-white aria-pressed:bg-[#ade6d6] aria-pressed:text-[#091b21]"
              aria-pressed={index === i}
              onClick={() => choose(i)}
            >
              {locationFor(p).name}
            </button>
          ))}
        </div>
        <div className="rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-7 lg:min-h-[330px]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-[#ade6d6]">
              0{index + 1} / 0{places.length}
            </span>
            <div className="flex gap-2">
              <button
                className={nav}
                aria-label="Previous city"
                onClick={() =>
                  choose((index + places.length - 1) % places.length)
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                className={nav}
                aria-label="Next city"
                onClick={() => choose((index + 1) % places.length)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
          <div aria-live={playing ? "off" : "polite"} onFocus={stop}>
            <h2 className="mt-3 text-3xl font-medium">{current.place}</h2>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-[#ade6d6]">
              {current.events.map((name) => (
                <a
                  key={name}
                  className="hover:underline"
                  href={name === "KubeCon" ? "#kubecon" : "#kubeauto"}
                >
                  {name} <ArrowDownRight className="inline" size={14} />
                </a>
              ))}
              {communities.map(
                (c, i) =>
                  c.city === city && (
                    <a
                      key={c.name}
                      href={"#group-" + i}
                      className="hover:underline"
                    >
                      {c.name} <ArrowDownRight className="inline" size={14} />
                    </a>
                  ),
              )}
            </div>
            <p className="mt-4 text-base leading-relaxed text-[#d3e1e0]">
              {current.note}
            </p>
            {current.session && (
              <a
                className="mt-4 inline-block text-sm underline underline-offset-4"
                href={"/talks/" + current.session + "/"}
              >
                View session →
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
