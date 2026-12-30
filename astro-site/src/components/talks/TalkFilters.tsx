import { lazy, Suspense, useEffect, useState } from "react";
import SessionGlobe from "./SessionGlobe";
import type { TalkData, TalkView } from "./types";

const TalksMap = lazy(() => import("./TalksMap"));

interface Props {
  talks: TalkData[];
  years: string[];
  categories: string[];
}

export default function TalkFilters({ talks, years, categories }: Props) {
  const [eventName, setEvent] = useState("");
  const [format, setFormat] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [hasVideo, setHasVideo] = useState(false);
  const [hasSlides, setHasSlides] = useState(false);
  const [view, setView] = useState<TalkView>("grid");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setEvent(params.get("event") ?? "");
    setFormat(params.get("format") ?? "");
    setHydrated(true);
    setYear(params.get("year") ?? "");
    setCategory(params.get("cat") ?? "");
    setLocation(params.get("location") ?? "");
    setHasVideo(params.get("video") === "1");
    setHasSlides(params.get("slides") === "1");
    const requestedView = params.get("view");
    if (
      requestedView === "grid" ||
      requestedView === "timeline" ||
      requestedView === "map"
    )
      setView(requestedView);
  }, []);

  const visibleTalks = talks.filter(
    (talk) =>
      (!eventName || talk.event === eventName) &&
      (!format || talk.format === format) &&
      (!year || talk.date.startsWith(year)) &&
      (!category || talk.categories.includes(category)) &&
      (!location || talk.location === location) &&
      (!hasVideo || Boolean(talk.video)) &&
      (!hasSlides || Boolean(talk.slides)),
  );

  useEffect(() => {
    if (!hydrated) return;
    document
      .querySelectorAll<HTMLElement>("[data-talk-card]")
      .forEach((card) => {
        const matches = visibleTalks.some(
          (talk) => talk.id === card.dataset.talkId,
        );
        card.hidden = !matches;
      });
    const results = document.getElementById("talk-results");
    if (results) results.dataset.view = view;
    const count = document.getElementById("talk-result-count");
    if (count)
      count.textContent = `${visibleTalks.length} ${visibleTalks.length === 1 ? "session" : "sessions"} found`;
    const empty = document.getElementById("talk-empty");
    if (empty) empty.hidden = visibleTalks.length > 0 || view === "map";

    const params = new URLSearchParams();
    if (eventName) params.set("event", eventName);
    if (format) params.set("format", format);
    if (year) params.set("year", year);
    if (category) params.set("cat", category);
    if (location) params.set("location", location);
    if (hasVideo) params.set("video", "1");
    if (hasSlides) params.set("slides", "1");
    if (view !== "grid") params.set("view", view);
    window.history.replaceState(
      window.history.state,
      "",
      `${window.location.pathname}${params.size ? `?${params}` : ""}${window.location.hash}`,
    );
  }, [
    visibleTalks,
    hydrated,
    format,
    eventName,
    year,
    category,
    location,
    hasVideo,
    hasSlides,
    view,
  ]);

  const reset = () => {
    setFormat("");
    setEvent("");
    setYear("");
    setCategory("");
    setLocation("");
    setHasVideo(false);
    setHasSlides(false);
    setView("grid");
  };
  const fields = [
    {
      label: "Location",
      value: location,
      options: [...new Set(talks.map((t) => t.location))].sort(),
      change: setLocation,
    },
    {
      label: "Format",
      value: format,
      options: ["Talk", "Workshop"],
      change: setFormat,
    },
    {
      label: "Topic",
      value: category,
      options: categories,
      change: setCategory,
    },
    { label: "Year", value: year, options: years, change: setYear },
    {
      label: "Event",
      value: eventName,
      options: [...new Set(talks.map((t) => t.event))].sort(),
      change: setEvent,
    },
  ];
  return (
    <>
      <div className="grid gap-5 md:grid-cols-[235px_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col justify-center gap-4 rounded-3xl border border-border bg-surface p-4">
          <div className="grid gap-2">
            {fields.map(({ label, value, options, change }) => (
              <label key={label} className="min-w-0 text-xs text-muted">
                {label}
                <select
                  aria-label={"Filter by " + label.toLowerCase()}
                  className="mt-1 block w-full truncate rounded-xl border border-border bg-background px-2 py-2 text-sm text-foreground"
                  value={value}
                  onChange={(e) => change(e.target.value)}
                >
                  <option value="">All {label.toLowerCase()}s</option>
                  {options.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={hasVideo}
                onChange={(event) => setHasVideo(event.target.checked)}
              />
              Has video
            </label>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                className="size-4 accent-primary"
                checked={hasSlides}
                onChange={(event) => setHasSlides(event.target.checked)}
              />
              Has slides
            </label>
            <button
              onClick={reset}
              className="ml-auto text-sm text-primary underline"
            >
              Reset
            </button>
          </div>
        </div>
        <SessionGlobe talks={visibleTalks} onPick={setLocation} />
      </div>
      <div className="my-7 flex flex-wrap items-center gap-4 border-b border-border pb-4">
        <div className="flex gap-1" aria-label="Talk view">
          {(["grid", "timeline", "map"] as TalkView[]).map((item) => (
            <button
              type="button"
              key={item}
              onClick={() => setView(item)}
              aria-pressed={view === item}
              className={`rounded-full px-4 py-2 text-sm capitalize font-medium ${view === item ? "bg-primary text-cornsilk dark:text-sage-ink" : "text-muted hover:bg-surface-2"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <span
          id="talk-result-count"
          className="ml-auto font-mono text-xs text-muted"
          aria-live="polite"
        >
          {talks.length} sessions found
        </span>
      </div>
      {location && (
        <p className="mb-5 text-sm text-muted">
          Location: <strong>{location}</strong>{" "}
          <button
            onClick={() => setLocation("")}
            className="ml-2 text-primary underline"
          >
            Clear
          </button>
        </p>
      )}
      {view === "map" && (
        <Suspense
          fallback={
            <div className="grid h-[520px] place-items-center rounded-2xl border border-border bg-surface text-sm text-muted">
              Loading map…
            </div>
          }
        >
          <TalksMap
            talks={visibleTalks}
            selectedLocation={location}
            onLocationClick={setLocation}
          />
        </Suspense>
      )}
    </>
  );
}
