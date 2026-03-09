import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  private mockUser: User = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com'
  };

  constructor() {
    // Simulate automatic login for demo purposes
    this.login('john@example.com', 'password123');
  }

  login(email: string, password: string): void {
    // Mock authentication - in real app, call backend API
    if (email && password) {
      localStorage.setItem('auth_token', 'mock-jwt-token-' + Date.now());
      this.currentUserSubject.next(this.mockUser);
      this.isAuthenticatedSubject.next(true);
    }
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    this.currentUserSubject.next(null);
    this.isAuthenticatedSubject.next(false);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }
}
