import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="hero-bg" style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;padding-top:80px;padding-bottom:80px;">
      <div style="width:100%;max-width:480px;">
        <!-- Logo -->
        <div style="text-align:center;margin-bottom:32px;">
          <div style="width:56px;height:56px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <h1 style="font-size:24px;font-weight:800;color:white;letter-spacing:-0.5px;">Create Account</h1>
          <p style="color:#6b7280;font-size:14px;margin-top:6px;">Register on PassVerify Portal</p>
        </div>

        <!-- Card -->
        <div class="glass" style="border-radius:20px;padding:36px;">
          @if (error()) {
            <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;padding:12px 16px;margin-bottom:20px;color:#f87171;font-size:13px;">
              ⚠️ {{ error() }}
            </div>
          }

          <form (ngSubmit)="onSubmit()" #regForm="ngForm">
            <div class="grid-2" style="margin-bottom:16px;">
              <div class="form-group">
                <label class="form-label">Full Name *</label>
                <input type="text" class="form-input" [(ngModel)]="formData.fullName" name="fullName" placeholder="Your full name" required>
              </div>
              <div class="form-group">
                <label class="form-label">User ID *</label>
                <input type="text" class="form-input" [(ngModel)]="formData.userId" name="userId" placeholder="Choose a user ID" required>
              </div>
            </div>

            <div class="form-group" style="margin-bottom:16px;">
              <label class="form-label">Email Address *</label>
              <input type="email" class="form-input" [(ngModel)]="formData.email" name="email" placeholder="your@email.com" required>
            </div>

            <div class="form-group" style="margin-bottom:16px;">
              <label class="form-label">Phone Number</label>
              <input type="tel" class="form-input" [(ngModel)]="formData.phone" name="phone" placeholder="+91 XXXXX XXXXX">
            </div>

            <div class="grid-2" style="margin-bottom:24px;">
              <div class="form-group">
                <label class="form-label">Password *</label>
                <input type="password" class="form-input" [(ngModel)]="formData.password" name="password" placeholder="Min. 6 characters" required minlength="6">
              </div>
              <div class="form-group">
                <label class="form-label">Confirm Password *</label>
                <input type="password" class="form-input" [(ngModel)]="confirmPassword" name="confirmPassword" placeholder="Repeat password" required>
              </div>
            </div>

            <button type="submit" class="btn-primary" style="width:100%;padding:13px;" [disabled]="loading()">
              @if (loading()) {
                <span style="display:flex;align-items:center;gap:8px;justify-content:center;">
                  <span class="spinner" style="width:18px;height:18px;border-width:2px;"></span> Creating account...
                </span>
              } @else {
                Create Account →
              }
            </button>
          </form>

          <div class="section-divider" style="margin:24px 0;"></div>

          <div style="text-align:center;">
            <p style="color:#6b7280;font-size:13px;">Already have an account?
              <a routerLink="/login" style="color:#60a5fa;font-weight:600;text-decoration:none;"> Sign in</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  formData = { userId: '', email: '', password: '', fullName: '', phone: '' };
  confirmPassword = '';
  loading = signal(false);
  error = signal('');

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.formData.userId || !this.formData.email || !this.formData.password || !this.formData.fullName) {
      this.error.set('Please fill in all required fields.');
      return;
    }
    if (this.formData.password !== this.confirmPassword) {
      this.error.set('Passwords do not match.');
      return;
    }
    if (this.formData.password.length < 6) {
      this.error.set('Password must be at least 6 characters.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    this.auth.register(this.formData).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/slots']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Registration failed. Please try again.');
      }
    });
  }
}
