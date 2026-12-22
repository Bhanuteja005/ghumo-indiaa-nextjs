export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Tour Packages", href: "/tour-packages" },
  { label: "Tour Blogs", href: "/tour-blogs" },
  { label: "Contact", href: "/contact" },
];
export const contact = {
  address: "Beta plaza mall Beta I, Greater Noida, Uttar Pradesh 201310",
  email: "contact@ghumoindiaa.com",
  phone: "83848 58662",
  whatsapp: "https://wa.link/yfeny1",
};
export const introduction =
  "We take you on unforgettable journeys, where every moment is yours to cherish. Explore new destinations and create lasting memories that will stay with you forever. Adventure awaits!";
export const destinations = [
  {
    name: "Delhi",
    count: 3,
    image: "/images/delhi.png",
    alt: "India Gate at sunset in New Delhi",
  },
  {
    name: "Agra",
    count: 2,
    image: "/images/agra.png",
    alt: "The Taj Mahal and its reflecting pool in Agra",
  },
  {
    name: "Rajasthan",
    count: 1,
    image: "/images/rajasthan.png",
    alt: "The pink sandstone facade of Hawa Mahal in Jaipur",
  },
] as const;
export type Destination = (typeof destinations)[number]["name"];
export type Tour = {
  slug: string;
  title: string;
  destination: Destination;
  days: number;
  nights: number;
  price: number;
  image: string;
  places: string[];
  summary: string;
};
export const tours: Tour[] = [
  {
    slug: "delhi-3-days",
    title: "2 Nights 3 Days Delhi Tour",
    destination: "Delhi",
    days: 3,
    nights: 2,
    price: 6599,
    image: "/images/red-fort.png",
    places: [
      "Red Fort",
      "Shantivan",
      "Raj Ghat",
      "India Gate",
      "Akshardham Temple",
      "Connaught Place",
      "Rashtrapati Bhavan",
    ],
    summary:
      "Discover the capital through its grand monuments, lively streets and remarkable history, with time to explore at your own pace.",
  },
  {
    slug: "delhi-pilgrimage-15-days",
    title: "14 Night 15 Days Delhi Tour",
    destination: "Delhi",
    days: 15,
    nights: 14,
    price: 25999,
    image: "/images/india-gate.png",
    places: [
      "Delhi",
      "Allahabad",
      "Faizabad",
      "Ayodhya",
      "Sarnath",
      "Varanasi (Kashi)",
      "Gaya",
      "Bodh Gaya",
      "Haridwar",
      "Rishikesh",
      "Laxman Jhoola",
      "Kedarnath",
      "Gowrikund",
      "Badrinath",
      "Mana",
      "Joshimath",
      "Rudraprayag",
      "Delhi",
    ],
    summary:
      "A memorable journey through North India’s sacred cities and Himalayan destinations. Ask our team about seasonal access and the complete itinerary.",
  },
  {
    slug: "delhi-day-tour",
    title: "Delhi Packages",
    destination: "Delhi",
    days: 1,
    nights: 0,
    price: 699,
    image: "/images/qutub-minar.png",
    places: ["Chandni Chowk", "India Gate", "Red Fort", "Qutub Minar"],
    summary:
      "Make a day of Delhi’s iconic landmarks, from the streets of Chandni Chowk to the magnificent Qutub Minar.",
  },
  {
    slug: "agra-mathura-vrindavan",
    title: "3 Night 4 Days",
    destination: "Agra",
    days: 4,
    nights: 3,
    price: 9999,
    image: "/images/agra.png",
    places: ["Agra", "Mathura", "Vrindavan"],
    summary:
      "Combine Agra’s architectural treasures with the spiritual atmosphere of Mathura and Vrindavan.",
  },
  {
    slug: "agra-one-day",
    title: "One Day",
    destination: "Agra",
    days: 1,
    nights: 0,
    price: 999,
    image: "/images/agra-fort.jpg",
    places: ["Taj Mahal", "Agra Fort"],
    summary:
      "Visit the Taj Mahal and Agra Fort on a compact day trip filled with Mughal history and beautiful architecture.",
  },
  {
    slug: "rajasthan-4-days",
    title: "4 Days 3 Night",
    destination: "Rajasthan",
    days: 4,
    nights: 3,
    price: 13999,
    image: "/images/rajasthan.png",
    places: [
      "Hawa Mahal",
      "Jaisalmer Fort",
      "Gadisar Lake",
      "Bada Bagh",
      "Kuldhara Village",
      "Khaba Fort",
      "Sam Sand Dunes",
      "Patwon Ki Haveli",
    ],
    summary:
      "Explore Rajasthan’s palaces, golden forts, desert landscapes and heritage streets. Your next great travel story starts here.",
  },
];
// Static testimonials are display-only demo content, not a live review feed.
export const testimonials = [
  {
    name: "Mridul",
    text: "An amazing experience from the first conversation to the last day. The team helped us put together a holiday that felt easy, personal and full of wonderful memories.",
  },
  {
    name: "Abhishek",
    text: "Our trip was planned beautifully. Comfortable journeys, thoughtful arrangements and a friendly team made it easy to enjoy every destination. We would love to travel with them again.",
  },
  {
    name: "Naina",
    text: "A lovely family holiday with plenty of moments to remember. We appreciated the helpful planning and the time to discover each place together.",
  },
];
