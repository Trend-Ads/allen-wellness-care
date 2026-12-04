type Treatment = {
  id: string;
  slug: string;
  title: string;
  category: "Massage" | "Body Care";
  price: string;
  duration?: string;
  detail: string;
  description: string;
  image: string;
  alt: string;
  carouselPhoto: { src: string; alt: string };
};

export const treatments: Treatment[] = [
  {
    id: "normal-massage",
    slug: "normal-massage",
    title: "Normal Massage",
    category: "Massage",
    price: "₹1,000",
    detail: "Gentle pressure",
    description: "A classic relaxation massage with slow, gentle strokes to help you unwind and ease everyday tension.",
    image: "/retreat/normal-massage.webp",
    alt: "Spa therapist resting her hands on a seated guest’s shoulders",
    carouselPhoto: {
      src: "/services/relaxation.webp",
      alt: "A woman gently massages the shoulders of a man seated in a linen robe.",
    },
  },
  {
    id: "deep-tissue",
    slug: "deep-tissue-massage",
    title: "Deep Tissue Massage",
    category: "Massage",
    price: "₹1,500",
    detail: "Firm pressure",
    description: "Slow, focused pressure works into tight muscles, with extra attention to areas such as the back and shoulders.",
    image: "/retreat/deep-tissue-massage.webp",
    alt: "Close-up of a therapist applying pressure to a guest’s shoulder",
    carouselPhoto: {
      src: "/services/deep-tissue.webp",
      alt: "A male therapist applies firm pressure to a woman's upper back.",
    },
  },
  {
    id: "butterfly-massage",
    slug: "four-hand-butterfly-massage",
    title: "Four-Hand Butterfly Massage",
    category: "Massage",
    price: "₹2,000",
    detail: "Two women therapists",
    description: "Two women therapists work in sync, using coordinated strokes for a flowing massage from both sides.",
    image: "/retreat/butterfly-massage.webp",
    alt: "Two spa therapists working together on a seated guest’s shoulders",
    carouselPhoto: {
      src: "/services/four-hand.webp",
      alt: "Two women work in tandem to massage a man's upper back and shoulders.",
    },
  },
  {
    id: "scrub-and-oil",
    slug: "scrub-and-oil-massage",
    title: "Scrub & Oil Massage",
    category: "Body Care",
    price: "₹2,500",
    duration: "1 hour 30 minutes",
    detail: "Body exfoliation and oil massage",
    description: "A body scrub gently exfoliates the skin, followed by an oil massage to leave skin feeling soft and smooth.",
    image: "/retreat/scrub-oil-massage.webp",
    alt: "Body scrub and amber massage oil beside a folded spa towel",
    carouselPhoto: {
      src: "/services/scrub-oil.webp",
      alt: "A woman works a grainy scrub into a man's forearm beside a bottle of massage oil.",
    },
  },
];
