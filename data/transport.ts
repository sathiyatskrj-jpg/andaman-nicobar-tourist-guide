
import { TransportRoute } from '../types';

export const transportRoutes: TransportRoute[] = [
  {
    type: "Ferry",
    name: "Port Blair to Havelock Island",
    route: "Phoenix Bay Jetty (Port Blair) -> Havelock Jetty",
    timings: "Morning (6 AM, 8 AM), Afternoon (1 PM, 2 PM)",
    frequency: "Daily",
    notes: "Booking in advance is highly recommended, especially during peak season. Both government and private ferries operate on this route."
  },
  {
    type: "Ferry",
    name: "Havelock to Neil Island",
    route: "Havelock Jetty -> Neil Island Jetty",
    timings: "Morning (9 AM), Afternoon (2 PM)",
    frequency: "Daily",
    notes: "A short 1-hour journey connecting two of the most popular tourist islands."
  },
  {
    type: "Ferry",
    name: "Neil Island to Port Blair",
    route: "Neil Island Jetty -> Phoenix Bay Jetty (Port Blair)",
    timings: "Morning (10:30 AM), Evening (4 PM)",
    frequency: "Daily",
    notes: "Connects back to the main island for return flights."
  },
  {
    type: "Bus",
    name: "Port Blair Local Sightseeing",
    route: "Aberdeen Bazaar -> Cellular Jail -> Corbyn's Cove",
    timings: "Runs throughout the day",
    frequency: "Every 30-45 minutes",
    notes: "Local buses are an economical way to get around Port Blair. Look for buses with destination boards."
  },
  {
    type: "Bus",
    name: "Port Blair to Wandoor",
    route: "Aberdeen Bazaar -> Wandoor (for Jolly Buoy Island)",
    timings: "Hourly from 6 AM to 3 PM",
    frequency: "Every hour",
    notes: "Wandoor is the gateway to the Mahatma Gandhi Marine National Park."
  },
];
