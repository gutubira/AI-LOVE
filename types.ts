
export enum UserRole {
  ADMIN = 'ADMIN',
  WRITER = 'WRITER',
  READER = 'READER'
}

export enum Topic {
  SPORTS = 'Sports',
  ECONOMICS = 'Economics',
  POLITICS = 'Politics'
}

export interface User {
  id: string;
  email: string;
  memberId: string;
  name: string;
  role: UserRole;
  isVerified: boolean;
  subscriptions: Topic[];
}

export interface Article {
  id: string;
  title: string;
  content: string;
  topic: Topic;
  authorId: string;
  authorName: string;
  status: 'draft' | 'published' | 'pending';
  createdAt: string;
  imageUrl?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}
