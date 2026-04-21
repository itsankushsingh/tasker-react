export interface User {
  _id: string;
  username: string;
  email: string;
  fullName?: string;
  role: 'admin' | 'user';
}

export interface Task {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'pending' | 'completed';
  assignedTo?: User | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  data: {
    user: User;
    accessToken: string;
  };
}
