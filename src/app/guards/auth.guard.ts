import { Injectable } from '@angular/core';
import { CanActivateChild } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivateChild {
  constructor(private authService: AuthService) {}

  canActivateChild(): boolean {
    if (this.authService.isLoggedIn()) {
      return true;
    }
    console.warn('Access denied: User is not authenticated');
    return false;
  }
}
