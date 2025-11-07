"use client";

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapComponentProps {
  lat: number;
  lng: number;
  locationName: string;
  accuracy?: number;
}

function MapUpdater({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView([lat, lng], 6);
  }, [lat, lng, map]);
  
  return null;
}

export default function MapComponent({ lat, lng, locationName, accuracy }: MapComponentProps) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={6}
      style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lng]}>
        <Popup>
          <div className="text-sm">
            <p className="font-semibold">{locationName}</p>
            <p className="text-xs text-gray-600">Lat: {lat.toFixed(4)}</p>
            <p className="text-xs text-gray-600">Lng: {lng.toFixed(4)}</p>
            {accuracy && (
              <p className="text-xs text-gray-600">Accuracy: ±{accuracy}m</p>
            )}
          </div>
        </Popup>
      </Marker>
      <MapUpdater lat={lat} lng={lng} />
    </MapContainer>
  );
}
