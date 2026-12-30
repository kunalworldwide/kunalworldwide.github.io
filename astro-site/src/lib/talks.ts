export interface TalkLocation {
  name: string;
  lat: number;
  lng: number;
}

export const talkLocations: Record<string, TalkLocation> = {
  'Salt Lake City, USA': {name:'Salt Lake City',lat:40.7608,lng:-111.891},
  'Hyderabad, India': {name:'Hyderabad',lat:17.385,lng:78.4867},
  'Amsterdam, Netherlands': { name: 'Amsterdam', lat: 52.3676, lng: 4.9041 },
  'Bangkok, Thailand': { name: 'Bangkok', lat: 13.7563, lng: 100.5018 },
  'Bengaluru, India': { name: 'Bengaluru', lat: 12.9716, lng: 77.5946 },
  'Chennai, India': { name: 'Chennai', lat: 13.0827, lng: 80.2707 },
  'Howrah, India': { name: 'Howrah', lat: 22.5958, lng: 88.2636 },
  'Kerala, India': { name: 'Kerala', lat: 10.8505, lng: 76.2711 },
  'Kolkata, India': { name: 'Kolkata', lat: 22.5726, lng: 88.3639 },
  'London, UK': { name: 'London', lat: 51.5074, lng: -0.1278 },
  'Mumbai, India': { name: 'Mumbai', lat: 19.076, lng: 72.8777 },
  Singapore: { name: 'Singapore', lat: 1.3521, lng: 103.8198 },
  'Yokohama, Japan': { name: 'Yokohama', lat: 35.4437, lng: 139.638 },
};

export function locationFor(name: string): TalkLocation {
  const location = talkLocations[name];
  if (!location) throw new Error(`Add coordinates for this talk location to src/lib/talks.ts: ${name}`);
  return location;
}
