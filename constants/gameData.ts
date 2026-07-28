// ============================================================
// constants/gameData.ts  — Categories & Words
// ============================================================
export interface Category {
  id: string;
  name: string;
  emoji: string;
  color: string;
  bgColor: string;
  words: string[];
  difficulty: "Easy" | "Medium" | "Hard";
}

export const CATEGORIES: Category[] = [
  {
    id: "act-it-out",
    name: "Act It Out",
    emoji: "🎭",
    color: "#FFFFFF",
    bgColor: "#7B2FBE",
    difficulty: "Easy",
    words: [
      "Diving", "Building", "Applauding", "Choosing", "Gasping",
      "Straightening", "Running Away", "Melting", "Scrubbing", "Pushing",
      "Outlining", "Whispering", "Juggling", "Sneaking", "Rowing",
      "Rocking", "Sneezing", "Shivering", "Tying Shoes", "Brushing Teeth",
      "Painting Nails", "Playing Guitar", "Hula Hooping", "Karate Chopping",
      "Ice Skating", "Rock Climbing", "Surfing", "Skydiving", "Limbo Dancing",
    ],
  },
  {
    id: "animals",
    name: "Animals",
    emoji: "🦁",
    color: "#FFFFFF",
    bgColor: "#00B37E",
    difficulty: "Easy",
    words: [
      "Dog", "Cat", "Elephant", "Penguin", "Giraffe",
      "Kangaroo", "Dolphin", "Parrot", "Tiger", "Monkey",
      "Rabbit", "Horse", "Lion", "Bear", "Shark",
      "Zebra", "Crocodile", "Flamingo", "Cheetah", "Gorilla",
      "Sloth", "Octopus", "Eagle", "Panda", "Koala",
    ],
  },
  {
    id: "brands",
    name: "Brands",
    emoji: "🍟",
    color: "#FFD700",
    bgColor: "#1A4D2E",
    difficulty: "Medium",
    words: [
      "McDonald's", "Apple", "Nike", "Google", "Coca-Cola",
      "Amazon", "Samsung", "Toyota", "Microsoft", "Disney",
      "Netflix", "Tesla", "Adidas", "Sony", "IKEA",
      "Starbucks", "Pepsi", "Ferrari", "Gucci", "Rolex",
      "YouTube", "Spotify", "Instagram", "Airbnb", "Uber",
    ],
  },
  {
    id: "music",
    name: "Music",
    emoji: "🎵",
    color: "#FFFFFF",
    bgColor: "#CC00CC",
    difficulty: "Medium",
    words: [
      "Guitar", "Piano", "Drums", "Violin", "Saxophone",
      "Trumpet", "Flute", "Harp", "Bass Guitar", "Keyboard",
      "Jazz", "Rock", "Pop", "Classical", "Hip Hop",
      "Opera", "Country", "R&B", "Reggae", "Electronic",
      "Rap Battle", "Air Guitar", "Beatboxing", "Karaoke", "Headbanging",
    ],
  },
  {
    id: "remix",
    name: "Remix",
    emoji: "🎲",
    color: "#FFFFFF",
    bgColor: "#3D3DCC",
    difficulty: "Hard",
    words: [
      "Time Travel", "Invisibility", "Teleportation", "Shrinking",
      "Mind Reading", "Cloning", "Levitation", "Superspeed",
      "Shape Shifting", "Invisibility Cloak", "Magic Wand", "Wormhole",
      "Parallel Universe", "Dream World", "Alien Invasion", "Robot Uprising",
      "Zombie Apocalypse", "Dragon Riding", "Mermaid", "Superhero Landing",
    ],
  },
  {
    id: "sports",
    name: "Sports",
    emoji: "🏆",
    color: "#FFFFFF",
    bgColor: "#1A8C4E",
    difficulty: "Easy",
    words: [
      "Cricket", "Football", "Basketball", "Tennis", "Hockey",
      "Volleyball", "Swimming", "Boxing", "Wrestling", "Badminton",
      "Golf", "Rugby", "Cycling", "Archery", "Gymnastics",
      "Surfing", "Skiing", "Baseball", "Rowing", "Karate",
      "Javelin Throw", "High Jump", "Synchronized Swimming", "Pole Vault", "Shot Put",
    ],
  },
];

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.id === id);
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}
