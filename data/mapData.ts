
import { MajorLocation, ConnectivityArea } from '../types';

// Note: These are approximate coordinates for demonstration purposes.
export const majorLocations: MajorLocation[] = [
  {
    name: "Port Blair",
    coords: { lat: 11.6234, lng: 92.7265 },
    description: "The capital city and main entry point to the islands."
  },
  {
    name: "Havelock Island",
    coords: { lat: 11.9767, lng: 92.9863 },
    description: "Famous for Radhanagar Beach and scuba diving."
  },
  {
    name: "Neil Island",
    coords: { lat: 11.8341, lng: 93.0416 },
    description: "A small, tranquil island known for its beaches."
  },
  {
    name: "Baratang Island",
    coords: { lat: 12.2355, lng: 92.7766 },
    description: "Home to limestone caves and mud volcanoes."
  },
  {
    name: "Diglipur",
    coords: { lat: 13.2571, lng: 92.9238 },
    description: "Northernmost town, known for Saddle Peak."
  },
];

export const connectivityAreas: ConnectivityArea[] = [
    {
        name: "Port Blair",
        coords: { lat: 11.6234, lng: 92.7265 },
        radius: 20000, // 20km radius
        strength: 'High',
    },
    {
        name: "Havelock Island",
        coords: { lat: 11.9767, lng: 92.9863 },
        radius: 15000, // 15km radius
        strength: 'High',
    },
    {
        name: "Neil Island",
        coords: { lat: 11.8341, lng: 93.0416 },
        radius: 10000, // 10km radius
        strength: 'Medium',
    }
];
