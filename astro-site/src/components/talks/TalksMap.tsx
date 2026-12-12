import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import { divIcon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect, useState } from 'react';
import { locationFor } from '../../lib/talks';
import type { TalkData } from './types';

interface Props {
  talks: TalkData[];
  onLocationClick: (location: string) => void;
  selectedLocation: string;
}

const markerIcon = (count: number, latest: boolean) => {
  const size = Math.min(54, 32 + count * 1.7);
  return divIcon({
    className: 'talk-map-marker',
    html: `<div style="width:${size}px;height:${size}px;background:${latest ? '#d4a373' : '#5c6b3a'};color:${latest ? '#2f3a1f' : '#fefae0'}">${count}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

export default function TalksMap({ talks, onLocationClick, selectedLocation }: Props) {
  const grouped = new Map<string, { name: string; lat: number; lng: number; talks: TalkData[] }>();
  for (const talk of talks) {
    const location = locationFor(talk.location);
    const group = grouped.get(location.name) ?? { ...location, talks: [] };
    group.talks.push(talk);
    grouped.set(location.name, group);
  }
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const observer = new MutationObserver(() => setDark(document.documentElement.classList.contains('dark')));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  const latestId = [...talks].sort((a, b) => b.date.localeCompare(a.date))[0]?.id;

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      <div className="h-[420px] w-full md:h-[520px]">
        <MapContainer center={[20, 78]} zoom={4} style={{ height: '100%', width: '100%' }} scrollWheelZoom>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            subdomains="abcd"
            maxZoom={19}
            url={dark ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png' : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'}
          />
          {[...grouped.values()].map((group) => (
            <Marker
              key={group.name}
              position={[group.lat, group.lng]}
              icon={markerIcon(group.talks.length, group.talks.some((talk) => talk.id === latestId))}
              eventHandlers={{ click: () => onLocationClick(group.talks[0].location) }}
            >
              <Popup>
                <div className="talk-popup">
                  <strong>{group.name}</strong>
                  <p>{group.talks.length} {group.talks.length === 1 ? 'session' : 'sessions'}</p>
                  <ul>
                    {group.talks.slice(0, 5).map((talk) => (
                      <li key={talk.id}><a href={`/talks/${talk.id}/`}>{talk.title}</a></li>
                    ))}
                  </ul>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border px-5 py-4 text-sm">
        <span className="font-semibold">{talks.length} sessions</span>
        <span className="text-muted">{grouped.size} cities</span>
        {selectedLocation && <button onClick={() => onLocationClick('')} className="ml-auto text-primary underline">Clear {selectedLocation}</button>}
      </div>
    </div>
  );
}
