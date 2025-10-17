export interface User {
  id: string;
  email: string;
  fullName?: string;
  avatarUrl?: string;
  role: "admin" | "manager" | "developer" | "viewer";
  createdAt: Date;
  updatedAt: Date;
}

export interface UpdateUserInput {
  id: string;
  fullName?: string;
  avatarUrl?: string;
  role?: User["role"];
}