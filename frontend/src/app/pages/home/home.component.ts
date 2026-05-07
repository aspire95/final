import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="hero-bg" style="min-height:100vh;">
      <!-- Navbar -->
      <nav class="navbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <div style="width:36px;height:36px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:10px;display:flex;align-items:center;justify-content:center;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </div>
          <div>
            <span style="font-size:18px;font-weight:800;color:white;letter-spacing:-0.5px;">PassVerify</span>
            <span style="font-size:10px;color:#6b7280;display:block;margin-top:-2px;letter-spacing:1px;text-transform:uppercase;">Document Verification</span>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <a routerLink="/track" class="btn-secondary" style="padding:8px 18px;font-size:13px;">🔍 Track Application</a>
          <a routerLink="/slots" class="btn-secondary" style="padding:8px 18px;font-size:13px;">View Slots</a>
          @if (auth.isAuthenticated()) {
            <a [routerLink]="auth.isAdmin() ? '/admin/dashboard' : '/slots'" class="btn-primary" style="padding:8px 18px;font-size:13px;">Dashboard →</a>
            <button (click)="auth.logout()" class="btn-danger" style="padding:8px 18px;font-size:13px;">Logout</button>
          } @else {
            <a routerLink="/login" class="btn-secondary" style="padding:8px 18px;font-size:13px;">Login</a>
            <a routerLink="/register" class="btn-primary" style="padding:8px 18px;font-size:13px;">Register</a>
          }
        </div>
      </nav>


      <!-- Hero Section -->
      <section style="padding:120px 40px 80px;max-width:1200px;margin:0 auto;text-align:center;">
        <div style="display:inline-flex;align-items:center;gap:8px;background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.3);border-radius:50px;padding:6px 16px;margin-bottom:32px;">
          <span style="width:8px;height:8px;background:#3b82f6;border-radius:50%;animation:pulse 2s infinite;"></span>
          <span style="font-size:12px;color:#60a5fa;font-weight:600;letter-spacing:1px;text-transform:uppercase;">Official Government Portal</span>
        </div>
        <h1 style="font-size:64px;font-weight:900;line-height:1.1;letter-spacing:-2px;margin-bottom:24px;">
          <span style="color:white;">Passport Document</span><br>
          <span class="gradient-text">Verification System</span>
        </h1>
        <p style="font-size:18px;color:#9ca3af;max-width:600px;margin:0 auto 48px;line-height:1.7;">
          Book your appointment, submit your application online, and track the status of your passport verification — all in one secure platform.
        </p>
        <div style="display:flex;gap:16px;justify-content:center;flex-wrap:wrap;">
          <a routerLink="/slots" class="btn-primary" style="padding:14px 32px;font-size:16px;">
            Book Appointment →
          </a>
          <a routerLink="/track" class="btn-secondary" style="padding:14px 32px;font-size:16px;">
            🔍 Track Application
          </a>
        </div>
      </section>

      <!-- Stats section -->
      <section style="padding:0 40px 80px;max-width:1200px;margin:0 auto;">
        <div class="grid-4">
          <div class="stat-card" style="text-align:center;">
            <div style="font-size:36px;font-weight:900;color:#60a5fa;margin-bottom:8px;">50K+</div>
            <div style="font-size:14px;color:#6b7280;">Applications Processed</div>
          </div>
          <div class="stat-card" style="text-align:center;">
            <div style="font-size:36px;font-weight:900;color:#34d399;margin-bottom:8px;">200+</div>
            <div style="font-size:14px;color:#6b7280;">Verification Centers</div>
          </div>
          <div class="stat-card" style="text-align:center;">
            <div style="font-size:36px;font-weight:900;color:#a78bfa;margin-bottom:8px;">99.8%</div>
            <div style="font-size:14px;color:#6b7280;">Uptime Reliability</div>
          </div>
          <div class="stat-card" style="text-align:center;">
            <div style="font-size:36px;font-weight:900;color:#fbbf24;margin-bottom:8px;">24/7</div>
            <div style="font-size:14px;color:#6b7280;">Online Support</div>
          </div>
        </div>
      </section>

      <!-- Features -->
      <section style="padding:0 40px 80px;max-width:1200px;margin:0 auto;">
        <h2 style="text-align:center;font-size:36px;font-weight:800;color:white;margin-bottom:48px;letter-spacing:-0.5px;">How It Works</h2>
        <div class="grid-3">
          <div class="card" style="padding:32px;text-align:center;">
            <div style="width:64px;height:64px;background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.3);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:28px;">📅</div>
            <h3 style="font-size:18px;font-weight:700;color:white;margin-bottom:12px;">1. Choose a Slot</h3>
            <p style="color:#6b7280;font-size:14px;line-height:1.7;">Browse available verification slots by date, location, and document type. Select the one most convenient for you.</p>
          </div>
          <div class="card" style="padding:32px;text-align:center;">
            <div style="width:64px;height:64px;background:rgba(139,92,246,0.15);border:1px solid rgba(139,92,246,0.3);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:28px;">📝</div>
            <h3 style="font-size:18px;font-weight:700;color:white;margin-bottom:12px;">2. Submit Application</h3>
            <p style="color:#6b7280;font-size:14px;line-height:1.7;">Fill in your personal details, passport information, and payment receipt. Submit the form online in minutes.</p>
          </div>
          <div class="card" style="padding:32px;text-align:center;">
            <div style="width:64px;height:64px;background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.3);border-radius:16px;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:28px;">✅</div>
            <h3 style="font-size:18px;font-weight:700;color:white;margin-bottom:12px;">3. Get Verified</h3>
            <p style="color:#6b7280;font-size:14px;line-height:1.7;">Receive your unique Application ID instantly. Track your application status at any time using the tracking portal.</p>
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section style="padding:0 40px 120px;max-width:1200px;margin:0 auto;">
        <div class="gradient-border" style="padding:60px;text-align:center;">
          <h2 style="font-size:36px;font-weight:800;color:white;margin-bottom:16px;">Ready to Get Started?</h2>
          <p style="color:#9ca3af;font-size:16px;margin-bottom:32px;">Book your passport verification appointment today — fast, secure, and hassle-free.</p>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <a routerLink="/slots" class="btn-primary" style="padding:14px 32px;font-size:15px;">View Available Slots</a>
            @if (!auth.isAuthenticated()) {
              <a routerLink="/register" class="btn-secondary" style="padding:14px 32px;font-size:15px;">Create Account</a>
            }
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer style="border-top:1px solid rgba(31,41,55,0.8);padding:24px 40px;text-align:center;color:#4b5563;font-size:13px;">
        © 2024 PassVerify — Passport Document Verification System. All rights reserved.
        &nbsp;|&nbsp;
        <a routerLink="/track" style="color:#6b7280;text-decoration:none;">Track Application</a>
        &nbsp;|&nbsp;
        <a routerLink="/login" style="color:#6b7280;text-decoration:none;">Admin Portal</a>
      </footer>
    </div>
  `
})
export class HomeComponent {
  constructor(public auth: AuthService) {}
}
