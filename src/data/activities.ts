import snorkelingImg from "@/assets/activity-snorkeling.jpg";
import kayakingImg from "@/assets/activity-kayaking.jpg";
import cleanupImg from "@/assets/activity-cleanup.jpg";
import boatTourImg from "@/assets/activity-boat-tour.jpg";

export interface Activity {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  duration: string;
  price: string;
  category: string;
  highlights: string[];
}

export const activities: Activity[] = [
  {
    id: "snorkeling-adventure",
    title: "Snorkeling Adventure",
    description: "Explore vibrant coral reefs and swim alongside tropical fish in crystal-clear waters.",
    fullDescription: "Dive into the magical underwater world of Shelly Beach! Our snorkeling adventure takes you to the best coral reef spots along the Mombasa coastline. Perfect for beginners and experienced snorkelers alike, you'll discover colorful fish, sea turtles, and stunning coral formations. All equipment provided, plus expert guides ensure your safety and help you spot the most incredible marine life.",
    image: snorkelingImg,
    duration: "3 hours",
    price: "KES 3,500",
    category: "Water Sports",
    highlights: [
      "Professional guide & equipment included",
      "Visit 2-3 reef locations",
      "Suitable for all skill levels",
      "Underwater photography available",
    ],
  },
  {
    id: "kayaking-tour",
    title: "Kayaking Tour",
    description: "Paddle through serene waters and discover hidden coves along the scenic coastline.",
    fullDescription: "Experience the beauty of Shelly Beach from a unique perspective with our guided kayaking tours. Glide through calm turquoise waters, explore secluded beaches, and witness stunning coastal scenery. Our stable kayaks are perfect for both solo adventurers and couples. Morning tours offer the best conditions and chances to spot dolphins!",
    image: kayakingImg,
    duration: "2 hours",
    price: "KES 2,000",
    category: "Water Sports",
    highlights: [
      "Stable, easy-to-paddle kayaks",
      "Scenic coastal route",
      "Wildlife spotting opportunities",
      "Great for beginners",
    ],
  },
  {
    id: "beach-cleanup",
    title: "Beach Cleanup",
    description: "Join our community efforts to keep Shelly Beach pristine and protect marine life.",
    fullDescription: "Make a positive impact during your visit! Join our weekly beach cleanup initiative and help preserve the natural beauty of Shelly Beach. It's a wonderful way to give back to the community, meet fellow eco-conscious travelers, and learn about marine conservation. Afterward, enjoy refreshments and a beach walk with our team. All ages welcome!",
    image: cleanupImg,
    duration: "2 hours",
    price: "Free",
    category: "Community",
    highlights: [
      "Free to participate",
      "Equipment provided",
      "Refreshments included",
      "Certificate of participation",
    ],
  },
  {
    id: "sunset-dhow-cruise",
    title: "Sunset Dhow Cruise",
    description: "Sail on a traditional dhow boat as the sun sets over the Indian Ocean.",
    fullDescription: "Experience the romance of a traditional Swahili dhow sailing at sunset. As the sky transforms into brilliant oranges and pinks, you'll cruise along the coast enjoying refreshments and light snacks. Our experienced crew shares stories of maritime history and local culture. A truly magical way to end your day at Shelly Beach!",
    image: boatTourImg,
    duration: "2.5 hours",
    price: "KES 4,500",
    category: "Tours",
    highlights: [
      "Traditional wooden dhow boat",
      "Refreshments & snacks included",
      "Live Swahili music",
      "Perfect for couples",
    ],
  },
];

export const getActivityById = (id: string): Activity | undefined => {
  return activities.find((activity) => activity.id === id);
};

export const getActivitiesByCategory = (category: string): Activity[] => {
  return activities.filter((activity) => activity.category === category);
};

export const categories = ["All", "Water Sports", "Tours", "Community"];
