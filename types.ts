
export type NavItem = 'Activities' | 'Transport' | 'Services' | 'Accommodation' | 'Planner' | 'Vibe Map';

export interface Activity {
  name: string;
  description: string;
  image: string;
  location: string;
  timings?: string;
  agencies?: string[];
  fare?: {
    adult?: number;
    child?: number;
    couple?: number;
  };
}

export interface TransportRoute {
  type: 'Ferry' | 'Bus';
  name:string;
  route: string;
  timings: string;
  frequency: string;
  notes?: string;
}

export interface Service {
    category: 'Helpline' | 'Bank/ATM';
    name: string;
    contact: string;
    details: string;
}

export interface TourOperator {
  name: string;
  category: 'Gold' | 'Silver' | 'Bronze';
  services: string;
  address: string;
  contact: string;
  owner: string;
  rating: number;
  reviewCount: number;
  coords: { lat: number; lng: number };
}

export interface Accommodation {
  type: 'Govt' | 'Private';
  name: string;
  island: string;
  department?: string; 
  place?: string; 
  phone?: string; 
  booking?: string; 
  address?: string; 
  grade?: string; 
}

export interface MajorLocation {
  name: string;
  coords: { lat: number; lng: number }; // Real coordinates
  description: string;
}

export interface ConnectivityArea {
  name: string;
  coords: { lat: number; lng: number }; // Real coordinates
  radius: number; // Radius in meters
  strength: 'High' | 'Medium';
}

export interface WeatherData {
    location: string | null;
    temperature: number | null;
    condition: 'Sunny' | 'Cloudy' | 'Rainy' | 'Partly Cloudy' | null;
}

export interface NewsItem {
  title: string;
  date: string;
  content: string;
  type: 'Alert' | 'Update' | 'Info';
}