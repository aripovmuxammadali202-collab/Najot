export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number; // in UZS, e.g. 50000 or higher
  type: 'ebook' | 'audiobook';
  grade: number | 'it'; // 1 to 11, or 'it' for Najot Ta'lim computer science books
  coverColor: string; // Tailwind color classes for card customization
  rating: number;
  pages: string[]; // Content pages for reading
  audioUrl?: string; // Simulated audio stream source
  duration?: string; // Audio length
  isPremium?: boolean;
}

export interface Comment {
  id: string;
  bookId: string;
  authorName: string;
  avatar: string;
  rating: number;
  text: string;
  timestamp: string;
}

export interface Message {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isUser: boolean;
  avatar: string;
  sentiment?: 'happy' | 'neutral' | 'question';
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  balance: number; // in UZS
  level: number;
  xp: number;
  ownedBooks: string[]; // ids of purchased books
  ratingsCount: number;
  minutesRead: number;
  createdAt: string;
}

export interface AdCampaign {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  linkText: string;
  themeColor: string;
}

export interface MemoryCard {
  id: number;
  symbol: string;
  isMatched: boolean;
  isFlipped: boolean;
}
