
import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Circle, Popup, useMap } from 'react-leaflet';
import { majorLocations, connectivityAreas } from '../data/mapData';
import { SunIcon, CloudIcon, SignalIcon, LocationMarkerIcon } from '../components/Icons';
import { WeatherData } from '../types';
import L from 'leaflet';

// --- Marker Icons ---
const defaultIcon = L.icon({
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = defaultIcon;

const userLocationIcon = L.divIcon({
    html: `<svg class="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707a1 1 0 00-1.414-1.414L10 10.586 8.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l3-3z" clip-rule="evenodd"></path></svg>`,
    className: 'bg-transparent border-0',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
});

// --- Map Configuration ---
const mapContainerStyle = { width: '100%', height: '100%', borderRadius: '0.5rem' };
const center: L.LatLngExpression = [12.00, 92.8];
const circleOptions = {
    high: { color: '#4ade80', fillColor: '#4ade80', fillOpacity: 0.15, weight: 2 },
    medium: { color: '#facc15', fillColor: '#facc15', fillOpacity: 0.15, weight: 2 }
};

// --- Map Controller Component ---
interface MapControllerProps {
    coords: L.LatLngExpression | null;
}
const MapController: React.FC<MapControllerProps> = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 14, { animate: true, duration: 1.5 });
    }
  }, [coords, map]);
  return null;
};

// --- Weather Utility ---
const getWeatherCondition = (code: number): WeatherData['condition'] => {
    if (code === 0) return 'Sunny';
    if (code >= 1 && code <= 3) return 'Partly Cloudy';
    if (code > 3 && code <= 48) return 'Cloudy';
    if (code > 48) return 'Rainy';
    return 'Cloudy';
}

interface VibeMapViewProps {
    initialCenter: { lat: number, lng: number } | null;
    onCenterHandled: () => void;
}
// --- Main View Component ---
const VibeMapView: React.FC<VibeMapViewProps> = ({ initialCenter, onCenterHandled }) => {
    const [jumpToCoords, setJumpToCoords] = useState<L.LatLngExpression | null>(null);
    const [userPosition, setUserPosition] = useState<L.LatLngExpression | null>(null);
    const [weather, setWeather] = useState<WeatherData>({ location: null, temperature: null, condition: null });
    const [weatherLoading, setWeatherLoading] = useState(true);

    useEffect(() => {
      if (initialCenter) {
        setJumpToCoords([initialCenter.lat, initialCenter.lng]);
        onCenterHandled(); // Signal that the initial center has been processed
      }
    }, [initialCenter, onCenterHandled]);

    // Fetch Weather Data
    useEffect(() => {
        const fetchWeather = async () => {
            setWeatherLoading(true);
            try {
                // Using Port Blair as the default weather location
                const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=11.62&longitude=92.72&current=temperature_2m,weather_code');
                const data = await response.json();
                setWeather({
                    location: "Port Blair",
                    temperature: Math.round(data.current.temperature_2m),
                    condition: getWeatherCondition(data.current.weather_code)
                });
            } catch (error) {
                console.error("Failed to fetch weather data", error);
                setWeather({ location: "Error", temperature: null, condition: null });
            } finally {
                setWeatherLoading(false);
            }
        };
        fetchWeather();
    }, []);

    const handleJump = (event: React.ChangeEvent<HTMLSelectElement>) => {
        const locationName = event.target.value;
        const location = majorLocations.find(l => l.name === locationName);
        if (location) {
            const coords: L.LatLngExpression = [location.coords.lat, location.coords.lng];
            setJumpToCoords(coords);
            setUserPosition(null); // Clear user position when jumping to a location
        }
    };
    
    const handleShowLocation = () => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coords: L.LatLngExpression = [position.coords.latitude, position.coords.longitude];
                setUserPosition(coords);
                setJumpToCoords(coords);
            },
            () => {
                alert('Could not get your location. Please ensure location services are enabled.');
            }
        );
    };

    const getWeatherIcon = () => {
        switch (weather.condition) {
            case 'Sunny': return <SunIcon className="w-8 h-8 text-yellow-300" />;
            case 'Cloudy': case 'Partly Cloudy': return <CloudIcon className="w-8 h-8 text-slate-400" />;
            case 'Rainy': return <CloudIcon className="w-8 h-8 text-blue-400" />;
            default: return null;
        }
    }

    return (
        <section>
            <div className="text-left mb-8">
                <h2 className="text-3xl font-bold text-cyan-300">Vibe Map</h2>
                <p className="mt-2 text-slate-400">An interactive overview of the islands' key locations, weather, and network coverage.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-grow h-[60vh] lg:h-[70vh] bg-slate-800/60 border border-slate-700 rounded-lg overflow-hidden relative shadow-md">
                   <MapContainer center={center} zoom={8} style={mapContainerStyle}>
                        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" attribution='&copy; OpenStreetMap &copy; CARTO' />
                        {majorLocations.map(loc => (
                            <Marker key={loc.name} position={[loc.coords.lat, loc.coords.lng]}><Popup>{loc.name}</Popup></Marker>
                        ))}
                        {connectivityAreas.map(area => (
                            <Circle key={area.name} center={[area.coords.lat, area.coords.lng]} radius={area.radius} pathOptions={area.strength === 'High' ? circleOptions.high : circleOptions.medium} />
                        ))}
                        {userPosition && <Marker position={userPosition} icon={userLocationIcon}><Popup>Your Location</Popup></Marker>}
                        {jumpToCoords && <Marker position={jumpToCoords}><Popup>Selected Location</Popup></Marker>}
                        <MapController coords={jumpToCoords} />
                   </MapContainer>
                </div>

                <div className="w-full lg:w-72 flex-shrink-0 space-y-6">
                    <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-4">
                        <h3 className="font-bold text-sky-300 mb-2">Current Vibe</h3>
                        {weatherLoading ? <p className="text-slate-300">Loading weather...</p> : (
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    {getWeatherIcon()}
                                    <span className="font-semibold text-lg">{weather.condition}</span>
                                </div>
                                <span className="text-2xl font-bold text-slate-200">{weather.temperature}°C</span>
                            </div>
                        )}
                    </div>

                    <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-4 space-y-3">
                         <h3 className="font-bold text-sky-300">Map Controls</h3>
                         <select onChange={handleJump} defaultValue="" className="w-full p-2 bg-slate-900/70 border border-slate-600 rounded-md text-slate-200 focus:outline-none focus:ring-2 focus:ring-sky-500">
                             <option value="" disabled>Jump to location...</option>
                             {majorLocations.map(loc => <option key={loc.name} value={loc.name}>{loc.name}</option>)}
                         </select>
                         <button onClick={handleShowLocation} className="w-full flex items-center justify-center gap-2 p-2 bg-sky-600/80 text-white rounded-md hover:bg-sky-600 transition-colors">
                            <LocationMarkerIcon className="w-5 h-5" />
                            Show My Location
                         </button>
                    </div>

                    <div className="bg-slate-800/60 border border-slate-700 rounded-lg p-4">
                        <h3 className="font-bold text-sky-300 mb-3">Map Legend</h3>
                        <ul className="space-y-2 text-sm text-slate-300">
                            <li className="flex items-center gap-3"><img src="https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png" alt="marker icon" className="h-5" /> Major Location</li>
                             <li className="flex items-center gap-3"><LocationMarkerIcon className="w-5 h-5 text-amber-400" /> Your Location</li>
                            <li className="flex items-center gap-3"><div className="w-4 h-4 rounded-full border-2 border-green-400 bg-green-500/30"></div> High Connectivity</li>
                            <li className="flex items-center gap-3"><div className="w-4 h-4 rounded-full border-2 border-yellow-400 bg-yellow-500/30"></div> Medium Connectivity</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VibeMapView;