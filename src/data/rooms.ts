import roomCottage from "@/assets/room-cottage.jpg";
import roomVip from "@/assets/room-vip.jpg";
import roomCouple from "@/assets/room-couple.jpg";
import roomBudget from "@/assets/room-budget.jpg";

export interface Room {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  shortDesc: string;
  image: string;
  amenities: string[];
  maxGuests: number;
  size: string;
}

export const rooms: Room[] = [
  {
    id: "family-cottage",
    name: "Family Garden Cottage",
    category: "Family Cottage",
    price: 8500,
    description:
      "Nestled amidst lush tropical gardens, our Family Garden Cottage offers the perfect retreat for families seeking comfort and nature. Featuring spacious interiors with traditional craftsmanship, a private veranda overlooking manicured gardens, and modern amenities for a seamless stay.",
    shortDesc: "Spacious cottage with garden views, perfect for families",
    image: roomCottage,
    amenities: ["King Bed + Twin", "Garden View", "Private Veranda", "AC", "WiFi", "TV", "Mini Fridge", "Room Service"],
    maxGuests: 4,
    size: "45 sqm",
  },
  {
    id: "vip-suite",
    name: "Royal VIP Suite",
    category: "VIP Suite",
    price: 15000,
    description:
      "Experience the pinnacle of luxury in our Royal VIP Suite. Premium dark wood furnishings, ambient golden lighting, and a private balcony with panoramic nature views create an unforgettable experience. Enjoy complimentary welcome amenities and priority resort services.",
    shortDesc: "Premium suite with panoramic views and luxury amenities",
    image: roomVip,
    amenities: ["King Bed", "Balcony", "Lake View", "AC", "WiFi", "Smart TV", "Mini Bar", "Bathtub", "Room Service", "Butler Service"],
    maxGuests: 2,
    size: "65 sqm",
  },
  {
    id: "couple-retreat",
    name: "Romantic Couple Retreat",
    category: "Couple Room",
    price: 6500,
    description:
      "Designed for romance, our Couple Retreat features intimate decor, mood lighting, and a private garden-view setting. Wake up to birdsong, enjoy breakfast on your private terrace, and create lasting memories in this enchanting hideaway.",
    shortDesc: "Intimate room designed for couples with romantic ambiance",
    image: roomCouple,
    amenities: ["Double Bed", "Garden View", "AC", "WiFi", "TV", "Room Service", "Welcome Flowers"],
    maxGuests: 2,
    size: "35 sqm",
  },
  {
    id: "comfort-room",
    name: "Comfort Standard Room",
    category: "Budget Room",
    price: 3500,
    description:
      "Affordable elegance at its finest. Our Comfort Standard Room provides all essential amenities in a clean, well-appointed space with natural light and garden views. The perfect choice for travelers who value quality without compromise.",
    shortDesc: "Clean, comfortable room with all essential amenities",
    image: roomBudget,
    amenities: ["Twin Beds", "Garden View", "AC", "WiFi", "TV"],
    maxGuests: 2,
    size: "25 sqm",
  },
];
