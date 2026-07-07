

import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
 imports: [FormsModule, RouterLink, CommonModule],


  template: `
    <div class="login-page">
      <div class="login-box">
        <h2>Login</h2>
        <p class="subtitle">Please login to access the inventory!</p>

        
        <div class="error-box" *ngIf="errorMessage">
          {{ errorMessage }}
        </div>

        <!-- LOGIN FORM -->
        <form (ngSubmit)="onLogin()">

         
          <label>Username or Email</label>
          <input
            type="text"
            [(ngModel)]="userNameOrEmail"
            name="userNameOrEmail"
            placeholder="Enter username or email"
            required>

   
          <label>Password</label>
          <input
            type="password"
            [(ngModel)]="password"
            name="password"
            placeholder="Enter password"
            required>

          <!-- Submit Button -->
          <button type="submit" [disabled]="loading">
            {{ loading ? 'Logging in...' : 'Login' }}
          </button>
        </form>

       
        <p class="link">
          New account? <a routerLink="/register">Register here</a>
        </p>
      </div>
    </div>
  `,

 
  styles: [`
    .login-page {
      min-height: 100vh;
      background: #0a0e27;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
    }

    .login-box {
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
      margin-bottom: 24px;
    }

    label {
      display: block;
      margin-top: 16px;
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
      margin-top: 24px;
      padding: 12px;
      background: #8b5cf6;
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      font-size: 15px;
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
      margin-bottom: 16px;
      font-size: 14px;
    }

    .link {
      text-align: center;
      margin-top: 20px;
      color: #94a3b8;
    }

    .link a {
      color: #a78bfa;
      text-decoration: none;
    }
  `]
})
export class LoginComponent {

  userNameOrEmail = '';
  password = '';
  errorMessage = '';
  loading = false;


  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

 
  onLogin() {
    this.loading = true;
    this.errorMessage = '';

    this.http.post<any>('https://localhost:7078/api/Auth/login', {
      userNameOrEmail: this.userNameOrEmail,
      password: this.password
    }).subscribe({
     
      next: (response) => {
        const token = response.data.token;
        const user = response.data.user;

       
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        
        alert('Login successful!');
        this.router.navigate(['/inventory']);
      },

     
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.error?.message || 'Login failed. Try again.';
      }
    });
  }
}
