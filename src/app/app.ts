import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet,
    Navbar
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title = 'Task Tracker';

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Initialize authentication
    console.log('Task Tracker Application Initialized');
    console.log('Current User:', this.authService.getCurrentUser());

    // Apply dark theme by default
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === null) {
      // First time user - set dark theme as default
      document.documentElement.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else if (savedTheme === 'dark') {
      // User previously chose dark theme
      document.documentElement.classList.add('dark-theme');
    }
  }
}
