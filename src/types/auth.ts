export interface LoginRequest {
    username: string;
    password: string;
  }
  
  export interface LoginResponse {
    token: string;
  }
  
  export interface SignupRequest {
    username: string;
    password: string;
    email: string;
    age: number;
    address?: string;
  }