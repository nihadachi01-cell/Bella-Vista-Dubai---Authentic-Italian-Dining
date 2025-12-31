
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Pizza' | 'Pasta' | 'Seafood' | 'Desserts';
  image: string;
}

export interface ReservationData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
}

export interface ContactData {
  name: string;
  email: string;
  subject: string;
  message: string;
}
