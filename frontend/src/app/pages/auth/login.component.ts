import { Component, signal } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="hero-bg" style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="width:100%;max-width:440px;">
        <!-- Logo -->
        <div style="text-align:center;margin-bottom:40px;">
          <div style="width:56px;height:56px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <h1 style="font-size:24px;font-weight:800;color:white;letter-spacing:-0.5px;">Welcome Back</h1>
          <p style="color:#6b7280;font-size:14px;margin-top:6px;">Sign in to PassVerify Portal</p>
        </div>

        <!-- Card -->
        <div class="glass" style="border-radius:20px;padding:36px;">
          @if (error()) {
            <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;padding:12px 16px;margin-bottom:20px;color:#f87171;font-size:13px;display:flex;align-items:center;gap:8px;">
              <span>⚠️</span> {{ error() }}
            </div>
          }

          <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
            <div class="form-group" style="margin-bottom:20px;">
              <label class="form-label">User ID or Email</label>
              <input
                type="text"
                class="form-input"
                [(ngModel)]="credentials.userId"
                name="userId"
                placeholder="Enter your User ID or email"
                required
                autocomplete="username">
            </div>
            <div class="form-group" style="margin-bottom:28px;">
              <label class="form-label">Password</label>
              <div style="position:relative;">
                <input
                  [type]="showPassword() ? 'text' : 'password'"
                  class="form-input"
                  [(ngModel)]="credentials.password"
                  name="password"
                  placeholder="Enter your password"
                  required
                  autocomplete="current-password"
                  style="padding-right:48px;">
                <button type="button" (click)="togglePassword()" style="position:absolute;right:14px;top:50%;transform:translateY(-50%);background:none;border:none;color:#6b7280;cursor:pointer;font-size:16px;">
                  {{ showPassword() ? '🙈' : '👁' }}
                </button>
              </div>
            </div>
            <button type="submit" class="btn-primary" style="width:100%;padding:13px;" [disabled]="loading()">
              @if (loading()) {
                <span style="display:flex;align-items:center;gap:8px;justify-content:center;">
                  <span class="spinner" style="width:18px;height:18px;border-width:2px;"></span> Signing in...
                </span>
              } @else {
                Sign In →
              }
            </button>
          </form>

          <div class="section-divider" style="margin:24px 0;"></div>

          <div style="text-align:center;">
            <p style="color:#6b7280;font-size:13px;">Don't have an account?
              <a routerLink="/register" style="color:#60a5fa;font-weight:600;text-decoration:none;"> Register here</a>
            </p>
            <p style="color:#6b7280;font-size:13px;margin-top:8px;">
              <a routerLink="/home" style="color:#6b7280;text-decoration:none;">← Back to Home</a>
            </p>
          </div>
        </div>

        <!-- Admin hint -->
        <div style="margin-top:20px;text-align:center;">
          <p style="color:#374151;font-size:12px;">
            Administrator? Use your admin credentials to access the management portal.
          </p>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  credentials = { userId: '', password: '' };
  loading = signal(false);
  error = signal('');
  showPassword = signal(false);

  constructor(private auth: AuthService, private router: Router, private route: ActivatedRoute) {}

  togglePassword() {
    this.showPassword.update(v => !v);
  }

  onSubmit() {
    if (!this.credentials.userId || !this.credentials.password) {
      this.error.set('Please enter your User ID and password.');
      return;
    }
    this.loading.set(true);
    this.error.set('');

    this.auth.login(this.credentials).subscribe({
      next: (res) => {
        this.loading.set(false);
        const returnUrl = this.route.snapshot.queryParams['returnUrl'];
        if (res.user.role === 'admin') {
          this.router.navigate([returnUrl || '/admin/dashboard']);
        } else {
          this.router.navigate([returnUrl || '/slots']);
        }
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Login failed. Please try again.');
      }
    });
  }
}
