export type UserRole = 'user' | 'admin';

export interface User {
  userId: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  createdAt: string;
}

export type IssueStatus = 'Pending' | 'In Progress' | 'Resolved';

export interface Issue {
  issueId: string;
  userId: string;
  userName: string;
  title: string;
  description: string;
  category: string;
  latitude: number;
  longitude: number;
  location: string;
  status: IssueStatus;
  image: string;
  createdAt: string;
  updatedAt?: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: string;
}
