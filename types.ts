
export interface QueueItem {
  id: string;
  name: string;
  avatar: string;
  service: string;
  price: number;
  arrivalTime: string;
  status: 'active' | 'waiting';
  waitMinutes?: number;
  delayMinutes?: number;
  chair?: string;
  barber?: string;
}

export interface ClientSubscriber {
  id: string;
  name: string;
  avatar?: string;
  initials: string;
  lastVisit: string;
  daysRemaining: number;
  status: 'active' | 'expiring' | 'warning' | 'expired' | 'canceled';
}

export interface Transaction {
  id: string;
  client: string;
  service: string;
  time: string;
  amount: number;
  status: 'paid' | 'pending';
}

export enum AppRoute {
  LOGIN = 'login',
  QUEUE = 'queue',
  CLIENTS = 'clients',
  FINANCE = 'finance',
  SUBSCRIBE = 'subscribe'
}
