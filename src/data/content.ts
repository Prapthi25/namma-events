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
    items: ["Engagement", "Haldi", "Mehendi", "Sangeet", "Reception", "Mandap", "Catering"],
    icon: Heart,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/8_dczto7.jpg",
    category: "Wedding",
  },
  {
    title: "Photography & Videography",
    description:
      "Cinematic films and timeless photographs that hold the day exactly as it felt.",
    items: ["Wedding Photography", "Cinema Photography", "Maternity Shoot", "Baby Shoot", "Event Coverage"],
    icon: Camera,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664720/15_tcnz24.jpg",
    category: "Wedding",
  },
  {
    title: "Birthday Events",
    description:
      "Theme, balloon and flower decor designed around the one being celebrated.",
    items: ["Theme Decor", "Balloon Decor", "Flower Decor", "Custom Decor"],
    icon: Cake,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664368/6_hrgxkh.jpg",
    category: "Celebration",
  },
  {
    title: "Anniversary Events",
    description:
      "Intimate, elegant settings that honour the years and the people in them.",
    items: ["Candle Setup", "Surprise Planning", "Balloon Decor", "Flower Decor", "Traditional Decor", "Surprise Decor"],
    icon: Gem,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664717/9_ovvip3.jpg",
    category: "Celebration",
  },
  {
    title: "Baby Shower",
    description:
      "Soft, joyful celebrations welcoming new beginnings with warmth and style.",
    items: ["Flower Decor", "Customise Decor"],
    icon: Baby,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/7_g3wd2f.jpg",
    category: "Celebration",
  },
  {
    title: "Naming Ceremony",
    description:
      "Traditional naming functions arranged with care for every custom and detail.",
    items: ["Cradle Decor", "Flower Decor", "Balloon Decor", "Traditional Decor", "Name Reveal"],
    icon: Sparkles,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/10_xf1hvv.jpg",
    category: "Celebration",
  },
  {
    title: "Reunion Events",
    description:
      "Gatherings that bring people back together — planned end to end.",
    items: ["Venue Setup", "Catering", "Entertainment", "Custom Packages"],
    icon: Users,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664719/13_wmmxti.jpg",
    category: "Celebration",
  },
  {
    title: "Half Saree Ceremony",
    description:
      "A graceful coming-of-age celebration staged with traditional elegance.",
    items: ["Floral Setup", "Traditional Decor"],
    icon: Crown,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664719/11_hd9nx5.jpg",
    category: "Celebration",
  },
  {
    title: "House Warming",
    description:
      "Auspicious housewarming setups blending tradition with refined decor.",
    items: ["Entrance Decor", "Pooja Setup", "Catering", "Choultry / Venue", "Lighting"],
    icon: Home,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789831361/house_warming_dmk4vz.jpg",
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
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664719/12_b052r4.jpg",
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
    items: ["Conference", "Seminar", "Product Launch", "Award Function", "School & College Events"],
    icon: Briefcase,
    image:
      "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664721/14_vqdenm.jpg",
    category: "Corporate",
  },
];

export const HERO_IMAGES = [
  "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789653858/5_rsrxom.jpg",
  "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789653306/3_ngkdtp.jpg",
  "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789652674/2_kbcpqr.jpg",
  "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789653308/4_jou7cd.jpg",
  "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/8_dczto7.jpg",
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

export type GalleryItem = {
  src: string;
  category: "Wedding" | "Birthday" | "Anniversary" | "Baby Shower" | "Naming Ceremony" | "House Warming" | "Corporate" | "Decor";
  title: string;
  aspect?: "portrait" | "landscape" | "square";
};

export const GALLERY: GalleryItem[] = [
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/8_dczto7.jpg",
    category: "Wedding",
    title: "Grand Royal Wedding Mandap & Floral Decor",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789884385/gallery3_fsdqut.jpg",
    category: "Wedding",
    title: "Grand Royal Wedding Mandap & Floral Decor",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789884388/gallery_kd5vga.jpg",
    category: "Wedding",
    title: "Grand Royal Wedding Mandap & Floral Decor",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784901199/wedding-stage-decoration-background-inside-the-building-with-elegant-and-beautiful-flower-decorations-free-photo_1_ypajcw.jpg",
    category: "Wedding",
    title: "Elegantly Staged Flower Mandap Backdrop",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784901450/IMG-20260607-WA0057_c7ybei.jpg",
    category: "Wedding",
    title: "Traditional South Indian Wedding Mandap",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664720/15_tcnz24.jpg",
    category: "Wedding",
    title: "Cinematic Wedding Photography & Stage Lighting",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784903936/IMG-20260528-WA0036_iwfnah.jpg",
    category: "Birthday",
    title: "Theme Birthday Balloon & Floral Arch",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784903965/IMG-20260607-WA0173_1_segjqd.jpg",
    category: "Birthday",
    title: "Royal Grand Birthday Celebration Backdrop",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784901797/IMG-20260607-WA0205_ab0glq.jpg",
    category: "Birthday",
    title: "Vibrant Customized Balloon & Light Stage",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664368/6_hrgxkh.jpg",
    category: "Birthday",
    title: "Luxury Birthday Party Decor & Lighting",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784903204/IMG-20260607-WA0358_kg6xhz.jpg",
    category: "Anniversary",
    title: "Intimate Anniversary Candlelight Setup",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784903203/IMG-20260607-WA0363_1_l3i2qm.jpg",
    category: "Anniversary",
    title: "Romantic Golden Anniversary Flower Decor",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784901608/IMG-20260607-WA0364_w2wq3k.jpg",
    category: "Anniversary",
    title: "Surprise Anniversary Celebration Stage",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664717/9_ovvip3.jpg",
    category: "Anniversary",
    title: "Elegant Floral Ring Backdrop for Couples",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784901652/IMG-20260522-WA0089_bjjve9.jpg",
    category: "Baby Shower",
    title: "Pastel Blossom Baby Shower Setup",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1784901409/IMG-20260606-WA0234_1_m8ppem.jpg",
    category: "Baby Shower",
    title: "Traditional Seemantham & Baby Shower Decor",
    aspect: "landscape",
  },
  
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/7_g3wd2f.jpg",
    category: "Baby Shower",
    title: "Floral & Balloon Soft Pastel Cradle Staging",
    aspect: "landscape",
  },
   {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789884389/gallery5_lr2r2y.jpg",
    category: "Baby Shower",
    title: "Floral & Balloon Soft Pastel Cradle Staging",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664718/10_xf1hvv.jpg",
    category: "Naming Ceremony",
    title: "Traditional Cradle & Name Reveal Ceremony",
    aspect: "portrait",
  },
    {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789885891/gallery4_suzwer.jpg",
    category: "Naming Ceremony",
    title: "Traditional Cradle & Name Reveal Ceremony",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789831361/house_warming_dmk4vz.jpg",
    category: "House Warming",
    title: "Auspicious Gruhapravesham House Warming Entrance",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664719/11_hd9nx5.jpg",
    category: "Naming Ceremony",
    title: "Graceful Traditional Half Saree Ceremony Mandap",
    aspect: "portrait",
  },
   {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789884440/gallery7_x0o70t.jpg",
    category: "Naming Ceremony",
    title: "Graceful Traditional Half Saree Ceremony Mandap",
    aspect: "portrait",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664719/12_b052r4.jpg",
    category: "Decor",
    title: "Exquisite Engagement & Ritual Plate Decoration",
    aspect: "square",
  },
    {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789884463/gallery_2_mcksaz.jpg",
    category: "Decor",
    title: "Exquisite Engagement & Ritual Plate Decoration",
    aspect: "square",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664721/14_vqdenm.jpg",
    category: "Corporate",
    title: "Corporate Gala Award Function Stage & AV Setup",
    aspect: "landscape",
  },
  {
    src: "https://res.cloudinary.com/dk05wqwo1/image/upload/v1789664719/13_wmmxti.jpg",
    category: "Wedding",
    title: "Grand Banquet Gathering & Reception Dining Setup",
    aspect: "landscape",
  },
];

export const CONTACT = {
  phones: ["96864 71248"],
  email: "nammaeventsn@gmail.com",
  instagram: "https://www.instagram.com/namma_events___",
  youtube: "https://youtube.com/@namma_events",
  address: "Old BM Road, Union Bank Near, Hunsur Mysore - 571105",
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
