import {
  Heart,
  Camera,
  Cake,
  Gem,
  Baby,
  Sparkles,
  Users,
  Crown,
  Home,
  UserPlus,
  UtensilsCrossed,
  Brush,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  items: string[];
  icon: LucideIcon;
  image: string;
  category: "Wedding" | "Celebration" | "Corporate" | "Decor";
};

export const SERVICES: Service[] = [
  {
    title: "Wedding Events",
    description:
      "Engagement, Haldi, Mehendi, Sangeet & Reception — every ritual staged with grandeur.",
    items: ["Engagement", "Haldi", "Mehendi", "Sangeet", "Reception"],
    icon: Heart,
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    category: "Wedding",
  },
  {
    title: "Photography & Videography",
    description:
      "Cinematic films and timeless photographs that hold the day exactly as it felt.",
    items: ["Wedding Photography", "Cinematic Films", "Event Coverage"],
    icon: Camera,
    image:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&w=900&q=80",
    category: "Wedding",
  },
  {
    title: "Birthday Events",
    description:
      "Theme, balloon and flower decor designed around the one being celebrated.",
    items: ["Theme Decor", "Balloon Decor", "Flower Decor", "Custom Decor"],
    icon: Cake,
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "Anniversary Events",
    description:
      "Intimate, elegant settings that honour the years and the people in them.",
    items: ["Couple Decor", "Candle Setup", "Surprise Planning"],
    icon: Gem,
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "Baby Shower",
    description:
      "Soft, joyful celebrations welcoming new beginnings with warmth and style.",
    items: ["Theme Setup", "Balloon Arch", "Photo Corner"],
    icon: Baby,
    image:
      "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "Naming Ceremony",
    description:
      "Traditional naming functions arranged with care for every custom and detail.",
    items: ["Cradle Decor", "Mandap Setup", "Ritual Coordination"],
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1607344645866-009c320b63e0?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "Reunion Events",
    description:
      "Gatherings that bring people back together — planned end to end.",
    items: ["Venue Setup", "Catering", "Entertainment"],
    icon: Users,
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "Half Saree Ceremony",
    description:
      "A graceful coming-of-age celebration staged with traditional elegance.",
    items: ["Stage Decor", "Floral Setup", "Photography"],
    icon: Crown,
    image:
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "House Warming",
    description:
      "Auspicious housewarming setups blending tradition with refined decor.",
    items: ["Entrance Decor", "Pooja Setup", "Catering"],
    icon: Home,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "Bride & Groom To Be",
    description:
      "Pre-wedding celebrations crafted for the couple at the centre of it all.",
    items: ["Theme Decor", "Photo Setup", "Surprise Planning"],
    icon: UserPlus,
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
    category: "Celebration",
  },
  {
    title: "Plate Decoration",
    description:
      "Exquisite plate and tray decor for engagements, gifting and rituals.",
    items: ["Engagement Trays", "Gift Decor", "Ritual Plates"],
    icon: UtensilsCrossed,
    image:
      "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=900&q=80",
    category: "Decor",
  },
  {
    title: "Makeover Services",
    description:
      "Bridal, groom and party makeovers by experienced professionals.",
    items: ["Bridal Makeover", "Groom Makeover", "Party Makeover"],
    icon: Brush,
    image:
      "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80",
    category: "Decor",
  },
  {
    title: "Corporate Events",
    description:
      "Conferences, seminars, product launches and award functions, run flawlessly.",
    items: ["Conference", "Seminar", "Product Launch", "Award Function"],
    icon: Briefcase,
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=80",
    category: "Corporate",
  },
];

export const STATS = [
  { value: 300, suffix: "+", label: "Events Managed" },
  { value: 100, suffix: "%", label: "End-to-End Planning" },
  { value: 50, suffix: "+", label: "Expert Team Members" },
  { value: 5, suffix: "★", label: "Average Client Rating" },
];

export const WHY_US = [
  {
    title: "300+ Events Managed",
    description:
      "A proven track record across weddings, corporate and traditional functions.",
  },
  {
    title: "End-to-End Planning",
    description:
      "From first concept to final farewell — one team handles every detail.",
  },
  {
    title: "Experienced Team",
    description:
      "Seasoned decorators, photographers and coordinators who deliver on the day.",
  },
  {
    title: "Affordable Luxury",
    description:
      "Premium execution with packages built for every budget and event size.",
  },
];

export const PACKAGES = [
  {
    name: "Silver",
    price: "₹49,999",
    tier: "silver",
    features: ["Basic Decoration", "Event Planning", "Standard Setup"],
  },
  {
    name: "Gold",
    price: "₹99,999",
    tier: "gold",
    features: ["Premium Decoration", "Photography", "Event Coordination"],
  },
  {
    name: "Platinum",
    price: "₹1,99,999",
    tier: "platinum",
    features: [
      "Complete Event Management",
      "Premium Decor",
      "Photography & Videography",
      "VIP Services",
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: "Priya & Karthik",
    event: "Wedding",
    quote:
      "Everything was perfectly planned. Our wedding was like a dream come true!",
  },
  {
    name: "Rohit Sharma",
    event: "Birthday",
    quote:
      "Namma Events made my birthday so special. The decor and support were fantastic!",
  },
  {
    name: "Ananya Reddy",
    event: "Reception",
    quote:
      "Professional team, beautiful execution and great coordination throughout.",
  },
  {
    name: "Vikram & Sneha",
    event: "Engagement",
    quote:
      "They handled every ritual with such care. We didn't have to worry about a thing.",
  },
];

export const GALLERY = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    category: "Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80",
    category: "Birthday",
  },
  {
    src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80",
    category: "Corporate",
  },
  {
    src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80",
    category: "Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?auto=format&fit=crop&w=800&q=80",
    category: "Birthday",
  },
  {
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80",
    category: "Corporate",
  },
  {
    src: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80",
    category: "Wedding",
  },
  {
    src: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=800&q=80",
    category: "Birthday",
  },
];

export const CONTACT = {
  phones: ["90193 77170", "+91 96864 71248"],
  email: "nammaeventsn@gmail.com",
  instagram: "https://www.instagram.com/namma_events___",
  youtube: "https://youtube.com/@namma_events",
  address: "Old BM Road, Union Bank Near, Hunsur - 571105",
  website: "www.nammaevents.com",
};

export const EVENT_TYPES = [
  "Wedding",
  "Birthday",
  "Corporate Event",
  "Anniversary",
  "Baby Shower",
  "Naming Ceremony",
  "Half Saree Ceremony",
  "House Warming",
  "Other",
];

export const BUDGET_RANGES = [
  "Under ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "Above ₹5,00,000",
];
