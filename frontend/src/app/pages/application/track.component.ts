import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-track',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe],
  template: `
    <div class="hero-bg" style="min-height:100vh;">
      <nav class="navbar">
        <a routerLink="/home" style="display:flex;align-items:center;gap:12px;text-decoration:none;">
          <div style="width:36px;height:36px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:10px;display:flex;align-items:center;justify-content:center;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <span style="font-size:18px;font-weight:800;color:white;">PassVerify</span>
        </a>
        <a routerLink="/slots" class="btn-secondary" style="padding:8px 16px;font-size:13px;">View Slots</a>
      </nav>

      <div style="padding:96px 40px 60px;max-width:700px;margin:0 auto;">
        <div style="text-align:center;margin-bottom:40px;">
          <div style="font-size:48px;margin-bottom:16px;">🔍</div>
          <h1 class="page-title" style="font-size:32px;text-align:center;">Track Your Application</h1>
          <p style="color:#6b7280;font-size:15px;margin-top:8px;">Enter your Application ID to check the current status</p>
        </div>

        <div class="glass" style="border-radius:20px;padding:36px;margin-bottom:28px;">
          <div style="display:flex;gap:12px;">
            <input
              type="text"
              class="form-input"
              [(ngModel)]="applicationId"
              placeholder="e.g. APP-XXXXX-XXXXXX"
              style="flex:1;text-transform:uppercase;font-family:'Courier New',monospace;font-size:15px;letter-spacing:1px;">
            <button (click)="track()" class="btn-primary" style="white-space:nowrap;padding:12px 24px;" [disabled]="loading()">
              @if (loading()) { Searching... } @else { Track →}
            </button>
          </div>
          @if (error()) {
            <div style="margin-top:16px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;padding:12px;color:#f87171;font-size:13px;">⚠️ {{ error() }}</div>
          }
        </div>

        @if (result()) {
          <div class="glass" style="border-radius:20px;padding:32px;animation:fadeIn 0.3s ease;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
              <div>
                <div style="font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;">Application ID</div>
                <div style="font-family:'Courier New',monospace;font-size:18px;font-weight:700;color:#60a5fa;letter-spacing:2px;">{{ result().applicationId }}</div>
              </div>
              <span [class]="'badge badge-' + result().status">{{ result().status | titlecase }}</span>
            </div>

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;">
              <div style="background:rgba(17,24,39,0.5);border-radius:10px;padding:14px;">
                <div style="font-size:11px;color:#6b7280;margin-bottom:4px;">Applicant Name</div>
                <div style="color:#d1d5db;font-weight:600;">{{ result().fullName }}</div>
              </div>
              <div style="background:rgba(17,24,39,0.5);border-radius:10px;padding:14px;">
                <div style="font-size:11px;color:#6b7280;margin-bottom:4px;">Email</div>
                <div style="color:#d1d5db;font-weight:600;">{{ result().email }}</div>
              </div>
              <div style="background:rgba(17,24,39,0.5);border-radius:10px;padding:14px;">
                <div style="font-size:11px;color:#6b7280;margin-bottom:4px;">Passport Type</div>
                <div style="color:#d1d5db;font-weight:600;">{{ result().passportType }}</div>
              </div>
              <div style="background:rgba(17,24,39,0.5);border-radius:10px;padding:14px;">
                <div style="font-size:11px;color:#6b7280;margin-bottom:4px;">Receipt Number</div>
                <div style="color:#d1d5db;font-weight:600;font-family:'Courier New',monospace;">{{ result().receiptNumber }}</div>
              </div>
              <div style="background:rgba(17,24,39,0.5);border-radius:10px;padding:14px;">
                <div style="font-size:11px;color:#6b7280;margin-bottom:4px;">Submitted On</div>
                <div style="color:#d1d5db;font-weight:600;">{{ result().submittedAt | date:'MMM dd, yyyy · HH:mm' }}</div>
              </div>
            </div>

            @if (result().remarks) {
              <div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:10px;padding:14px;color:#fbbf24;font-size:13px;">
                📋 <strong>Remarks:</strong> {{ result().remarks }}
              </div>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class TrackComponent {
  applicationId = '';
  loading = signal(false);
  error = signal('');
  result = signal<any>(null);

  constructor(private api: ApiService) {}

  track() {
    if (!this.applicationId.trim()) {
      this.error.set('Please enter an Application ID.');
      return;
    }
    this.loading.set(true);
    this.error.set('');
    this.result.set(null);

    this.api.trackApplication(this.applicationId.trim().toUpperCase()).subscribe({
      next: (res) => { this.loading.set(false); this.result.set(res.application); },
      error: (err) => { this.loading.set(false); this.error.set(err.error?.message || 'Application not found.'); }
    });
  }
}
