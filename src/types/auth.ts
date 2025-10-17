export interface AuthResponse {
  user: {
    id: string;
    email: string;
    fullName?: string;
    avatarUrl?: string;
    role: string;
  };
  token: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface SignUpInput {
  email: string;
  password: string;
  fullName?: string;
}