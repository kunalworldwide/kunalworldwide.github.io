import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import { divIcon, marker, markerClusterGroup } from 'leaflet';
import 'leaflet.markercluster';
import type { TalkData } from './types';

export interface CityGroup {
  name: string;
  lat: number;
  lng: number;
  talks: TalkData[];
}

interface Props {
  groups: CityGroup[];
  latestId?: string;
  onLocationClick: (location: string) => void;
}

const markerIcon = (count: number, latest: boolean) => {
  const size = Math.min(54, 32 + count * 1.7);
  return divIcon({
    className: `talk-map-marker${latest ? ' is-latest' : ''}`,
    html: `<div style="width:${size}px;height:${size}px">${count}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

function popup(group: CityGroup) {
  const container = document.createElement('div');
  container.className = 'talk-popup';
  const heading = document.createElement('strong');
  heading.textContent = group.name;
  const count = document.createElement('p');
  count.textContent = `${group.talks.length} ${group.talks.length === 1 ? 'session' : 'sessions'}`;
  const list = document.createElement('ul');
  for (const talk of group.talks.slice(0, 5)) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `/talks/${encodeURIComponent(talk.id)}/`;
    link.textContent = talk.title;
    item.appendChild(link);
    list.appendChild(item);
  }
  container.append(heading, count, list);
  return container;
}

export default function CityClusters({ groups, latestId, onLocationClick }: Props) {
  const map = useMap();
  useEffect(() => {
    const layers = groups.map((group) => {
      const latest = group.talks.some((talk) => talk.id === latestId);
      const point = marker([group.lat, group.lng], {
        icon: markerIcon(group.talks.length, latest),
        title: `${group.talks.length} ${group.talks.length === 1 ? 'session' : 'sessions'} in ${group.name}`,
        alt: `${group.talks.length} sessions in ${group.name}`,
      });
      Object.assign(point.options, { sessionCount: group.talks.length, latest });
      point.bindPopup(popup(group));
      point.on('click', () => onLocationClick(group.talks[0].location));
      return point;
    });

    const cluster = markerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 42,
      iconCreateFunction: (group) => {
        const markers = group.getAllChildMarkers();
        const count = markers.reduce((sum, point) => sum + Number((point.options as typeof point.options & { sessionCount?: number }).sessionCount ?? 1), 0);
        const latest = markers.some((point) => (point.options as typeof point.options & { latest?: boolean }).latest);
        const size = Math.min(54, 32 + count * 1.7);
        return divIcon({
          className: `talk-map-marker${latest ? ' is-latest' : ''}`,
          html: `<div style="width:${size}px;height:${size}px">${count}</div>`,
          iconSize: [size, size],
          iconAnchor: [size / 2, size / 2],
        });
      },
    });
    cluster.addLayers(layers);
    map.addLayer(cluster);
    return () => void map.removeLayer(cluster);
  }, [map, groups, latestId, onLocationClick]);

  return null;
}
