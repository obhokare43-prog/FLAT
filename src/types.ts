export interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Flat {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  bhk: number;
  imageUrl: string;
  amenities: string;
  isAvailable: boolean;
}

export interface Booking {
  id: number;
  userId: number;
  flatId: number;
  bookingDate: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  flatTitle?: string;
  location?: string;
  price?: number;
  userName?: string;
  userEmail?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}
