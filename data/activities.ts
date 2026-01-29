
import { Activity } from '../types';

export const activities: Activity[] = [
  {
    name: "Scuba Diving at Havelock Island",
    description: "Immerse yourself in a breathtaking underwater paradise. Havelock Island is globally renowned for its crystal-clear waters, vibrant coral reefs, and an astonishing diversity of marine life. Whether you're a first-timer looking for a 'Discover Scuba Dive' or a certified pro, there's a dive site for you. Explore places like Nemo Reef, famous for its gentle currents and abundant clownfish, or the more challenging Johnny's Gorge for encounters with reef sharks, rays, and massive schools of fish. The best season for diving is from October to May when the visibility is at its peak, offering a truly unforgettable experience of swimming alongside sea turtles, colorful parrotfish, and majestic manta rays.",
    image: "https://picsum.photos/seed/scuba/400/300",
    location: "Havelock Island (Swaraj Dweep)",
    timings: "8:00 AM - 3:00 PM",
    agencies: ["Barefoot Scuba", "Dive India", "Ocean Tribe Scuba"],
    fare: {
      adult: 3500,
      couple: 6500,
    }
  },
  {
    name: "Visit Cellular Jail National Memorial",
    description: "Step back in time and witness a crucial chapter of India's freedom struggle at the Cellular Jail National Memorial. This imposing colonial prison, originally built to exile political prisoners, stands as a solemn testament to the sacrifices made by countless freedom fighters. Walk through the solitary confinement cells, visit the gallows where prisoners were executed, and feel the weight of history in its corridors. The experience is elevated by the captivating Light and Sound show held every evening, which narrates the harrowing saga of the jail and its inmates through a powerful combination of lights and voice-overs. It's a deeply moving and essential visit for anyone interested in Indian history.",
    image: "https://picsum.photos/seed/jail/400/300",
    location: "Port Blair",
    timings: "9:00 AM - 5:00 PM (Closed on Mondays)",
    agencies: ["Government Operated (A&N Administration)"],
    fare: {
      adult: 30,
      child: 15
    }
  },
  {
    name: "Snorkeling at Elephant Beach",
    description: "A thrilling 20-minute speedboat ride from Havelock's main jetty takes you to the pristine Elephant Beach, a haven for snorkelers. The beach is famous for its calm, shallow, and crystal-clear turquoise waters, which reveal a stunning underwater world just a few meters from the shore. The coral reefs here are remarkably well-preserved and teeming with colorful fish. You don't need to be a swimmer to enjoy this; just put on your gear, float, and watch the vibrant marine life go about its day. It's an ideal spot for families and beginners. Besides snorkeling, you can also indulge in other water sports like sea walking or simply relax on the white sandy shore.",
    image: "https://picsum.photos/seed/snorkeling/400/300",
    location: "Havelock Island (Swaraj Dweep)",
    timings: "9:00 AM - 4:00 PM",
    agencies: ["Local boat operators at Havelock Jetty"],
    fare: {
      adult: 1000,
      child: 800,
    }
  },
  {
    name: "Relax at Radhanagar Beach",
    description: "Often listed among the world's most beautiful beaches, Radhanagar Beach (Beach No. 7) is the crown jewel of the Andaman Islands. As you emerge from the lush green forest that lines its edge, you're greeted by a vast expanse of powder-soft white sand and the mesmerizing sight of perfectly turquoise water. The beach's gentle slope makes it perfect for swimming and frolicking in the waves. It is most famous for its spectacular sunsets, where the sky transforms into a canvas of fiery oranges, pinks, and purples. With clean facilities and a serene atmosphere, Radhanagar Beach is the ultimate destination for relaxation, romantic walks, and capturing postcard-perfect photographs.",
    image: "https://picsum.photos/seed/beach/400/300",
    location: "Havelock Island (Swaraj Dweep)",
    timings: "Sunrise to Sunset",
  },
  {
    name: "Glass Bottom Boat Ride",
    description: "Discover the magic of Andaman's coral reefs without taking a dip in the water. The Glass Bottom Boat Ride is a fantastic activity for all ages, especially families with young children, non-swimmers, or anyone who prefers to stay dry. These specially designed boats have a large glass panel at the bottom, offering a clear window into the vibrant underwater ecosystem below. As you glide over the reefs of North Bay Island or Jolly Buoy, you'll be mesmerized by the intricate coral formations and the schools of brightly colored fish swimming right beneath your feet. It's like having your own personal, mobile aquarium, providing a safe and fascinating glimpse into the rich marine biodiversity of the islands.",
    image: "https://picsum.photos/seed/boat/400/300",
    location: "North Bay Island / Jolly Buoy Island",
    timings: "10:00 AM - 3:00 PM",
    agencies: ["Andaman Water Sports Complex", "Local operators at Wandoor Jetty"],
    fare: {
      adult: 600,
      child: 400
    }
  },
  {
    name: "Trek to Munda Pahad",
    description: "For adventure seekers and nature lovers, the trek to Munda Pahad at Chidiya Tapu offers an exhilarating experience with a rewarding payoff. The trail, which is about 1.5 km long, winds through dense tropical forests, offering glimpses of native birds and wildlife. While parts of the trek can be a bit challenging, the path is mostly well-defined. The real reward lies at the end of the trail: a dramatic cliff-top viewpoint, known as 'Sunset Point.' From here, you get a stunning, panoramic vista of the vast blue sea and the scattered, lush green islands. As its name suggests, visiting during sunset is a truly magical experience, as the sky and sea are set ablaze with color.",
    image: "https://picsum.photos/seed/trek/400/300",
    location: "Chidiya Tapu, South Andaman",
    timings: "Sunrise to Sunset (Best before 4 PM)",
    agencies: ["Self-guided trek"],
    fare: {
      adult: 20
    }
  },
];