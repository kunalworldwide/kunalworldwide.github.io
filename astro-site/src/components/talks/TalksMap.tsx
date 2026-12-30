import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { latLngBounds } from 'leaflet';
import { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import { locationFor } from '../../lib/talks';
import CityClusters, { type CityGroup } from './CityClusters';
import type { TalkData } from './types';

interface Props {
  talks: TalkData[];
  onLocationClick: (location: string) => void;
  selectedLocation: string;
}

function FitMapBounds({ groups }: { groups: CityGroup[] }) {
  const map = useMap();
  useEffect(() => {
    if (groups.length === 0) return;
    map.fitBounds(latLngBounds(groups.map((group) => [group.lat, group.lng])), {
      padding: [30, 30],
      maxZoom: 6,
    });
  }, [map, groups]);
  return null;
}

export default function TalksMap({ talks, onLocationClick, selectedLocation }: Props) {
  const grouped = new Map<string, CityGroup>();
  for (const talk of talks) {
    const location = locationFor(talk.location);
    const group = grouped.get(location.name) ?? { ...location, talks: [] };
    group.talks.push(talk);
    grouped.set(location.name, group);
  }
  const groups = [...grouped.values()];
  const latestId = [...talks].sort((a, b) => b.date.localeCompare(a.date))[0]?.id;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="h-[420px] w-full md:h-[520px]">
        <MapContainer center={[20, 78]} zoom={3} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            maxZoom={19}
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitMapBounds groups={groups} />
          <CityClusters groups={groups} latestId={latestId} onLocationClick={onLocationClick} />
        </MapContainer>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border px-5 py-4 text-sm">
        <span className="font-semibold">{talks.length} sessions · {grouped.size} cities</span>
        <span className="text-muted">Select a badge for its talks. Bronze marks the latest session.</span>
        {selectedLocation && <button onClick={() => onLocationClick('')} className="ml-auto text-primary underline">Clear {selectedLocation}</button>}
      </div>
    </div>
  );
}
