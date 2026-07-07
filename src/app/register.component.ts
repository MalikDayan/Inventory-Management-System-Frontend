
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
imports: [FormsModule, RouterLink, CommonModule],

  template: `
    <div class="register-page">
      <div class="register-box">
        <h2>Create Account</h2>
        <p class="subtitle">Register to start managing inventory</p>

        <div class="error-box" *ngIf="errorMessage">
          {{ errorMessage }}
        </div>

  
        <div class="success-box" *ngIf="successMessage">
          {{ successMessage }}
        </div>

        <form (ngSubmit)="onRegister()">

          <label>Full Name</label>
          <input
            type="text"
            [(ngModel)]="fullName"
            name="fullName"
            placeholder="Ali Khan (Start from capital letter)"
            required>

          <label>Username</label>
          <input
            type="text"
            [(ngModel)]="userName"
            name="userName"
            placeholder="unique username"
            required>

          <label>Email</label>
          <input
            type="email"
            [(ngModel)]="email"
            name="email"
            placeholder="you@gmail.com"
            required>

          <label>Password</label>
          <input
            type="password"
            [(ngModel)]="password"
            name="password"
            placeholder="8+ chars, A-Z, a-z, 0-9, special"
            required>

          <button type="submit" [disabled]="loading">
            {{ loading ? 'Creating account...' : 'Register' }}
          </button>
        </form>

        <p class="link">
          Already have account? <a routerLink="/login">Login here</a>
        </p>
      </div>
    </div>
  `,

  styles: [`
    .register-page {
      min-height: 100vh;
      background: #0a0e27;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .register-box {
      background: #141a3a;
      padding: 40px;
      border-radius: 12px;
      width: 100%;
      max-width: 400px;
      color: white;
      box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    }

    h2 {
      text-align: center;
      margin: 0 0 8px 0;
      color: #8b5cf6;
    }

    .subtitle {
      text-align: center;
      color: #94a3b8;
      margin-bottom: 20px;
    }

    label {
      display: block;
      margin-top: 14px;
      margin-bottom: 6px;
      font-weight: 500;
    }

    input {
      width: 100%;
      padding: 10px 14px;
      background: #1a1f3a;
      border: 1px solid rgba(255,255,255,0.1);
      border-radius: 8px;
      color: white;
      font-size: 14px;
    }

    input:focus {
      outline: none;
      border-color: #8b5cf6;
    }

    button {
      width: 100%;
      margin-top: 20px;
      padding: 12px;
      background: #8b5cf6;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }

    button:hover:not(:disabled) {
      background: #7c3aed;
    }

    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .error-box {
      background: rgba(239, 68, 68, 0.15);
      border: 1px solid #ef4444;
      color: #fca5a5;
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 14px;
      font-size: 14px;
    }

    .success-box {
      background: rgba(16, 185, 129, 0.15);
      border: 1px solid #10b981;
      color: #6ee7b7;
      padding: 10px;
      border-radius: 8px;
      margin-bottom: 14px;
      font-size: 14px;
    }

    .link {
      text-align: center;
      margin-top: 18px;
      color: #94a3b8;
    }

    .link a {
      color: #a78bfa;
      text-decoration: none;
    }
  `]
})
export class RegisterComponent {


  fullName = '';
  userName = '';
  email = '';
  password = '';
  errorMessage = '';
  successMessage = '';
  loading = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

 
  onRegister() {
    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

  
    this.http.post<any>('https://localhost:7078/api/Auth/register', {
      fullName: this.fullName,
      userName: this.userName,
      email: this.email,
      password: this.password
    }).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = 'Account created! Redirecting to login...';

       
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Registration failed';

       
        if (err.error?.errors && err.error.errors.length > 0) {
          this.errorMessage = err.error.errors.join('. ');
        }
      }
    });
  }
}
