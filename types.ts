
export type UserRole = 'CLIENT' | 'CLEANER';

export interface User {
  id: string;
  name: string;
  photo: string;
  phone: string;
  location: string;
  role: UserRole;
  rating: number; // For cleaners, this is their pro rating. For clients, their contractor rating.
  reviewsCount: number;
}

export interface Client extends User {
  contractorRating: number; // Rating given by cleaners
  contractorReviewsCount: number;
  completedBookings: number;
}

export interface PortfolioItem {
  id: string;
  type: 'BEFORE_AFTER' | 'VIDEO';
  beforeUrl?: string;
  afterUrl?: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  description: string;
}

export interface Cleaner extends User {
  description: string;
  services: string[];
  hourlyRate: number;
  experienceYears: number;
  verified: boolean;
  topRated: boolean;
  highTrust: boolean;
  availability: string[]; // ['Seg', 'Ter', ...]
  portfolio?: PortfolioItem[];
}

export interface CleaningRequest {
  id: string;
  clientId: string;
  propertyType: 'CASA' | 'APARTAMENTO';
  size: number;
  rooms: number;
  date: string;
  time: string;
  notes: string;
  status: 'PENDENTE' | 'ACEITO' | 'CONCLUIDO';
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface Chat {
  id: string;
  participants: string[];
  lastMessage: string;
  timestamp: string;
}
