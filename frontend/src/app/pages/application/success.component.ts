import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-success',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  template: `
    <div class="hero-bg" style="min-height:100vh;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="width:100%;max-width:560px;">
        <div class="glass" style="border-radius:24px;padding:48px 40px;text-align:center;">
          <div style="width:100px;height:100px;background:rgba(16,185,129,0.15);border:2px solid rgba(16,185,129,0.5);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 28px;font-size:48px;">✅</div>
          <h1 style="font-size:28px;font-weight:800;color:white;margin-bottom:12px;">Application Submitted!</h1>
          <p style="color:#6b7280;font-size:15px;margin-bottom:32px;line-height:1.7;">Your passport document verification application has been successfully submitted.</p>
          <div style="background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.3);border-radius:14px;padding:24px;margin-bottom:28px;">
            <div style="font-size:12px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin-bottom:8px;">Your Application ID</div>
            <div style="font-family:'Courier New',monospace;font-size:24px;font-weight:700;color:#60a5fa;letter-spacing:3px;">{{ applicationId() }}</div>
          </div>
          @if (application()) {
            <div style="background:rgba(17,24,39,0.5);border:1px solid rgba(31,41,55,0.5);border-radius:12px;padding:20px;margin-bottom:28px;text-align:left;">
              <h3 style="font-size:13px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:14px;">Application Summary</h3>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
                <div><div style="font-size:11px;color:#6b7280;">Applicant</div><div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ application().fullName }}</div></div>
                <div><div style="font-size:11px;color:#6b7280;">Email</div><div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ application().email }}</div></div>
                <div><div style="font-size:11px;color:#6b7280;">Slot ID</div><div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ application().slotId }}</div></div>
                <div><div style="font-size:11px;color:#6b7280;">Passport Type</div><div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ application().passportType }}</div></div>
                <div><div style="font-size:11px;color:#6b7280;">Receipt No.</div><div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ application().receiptNumber }}</div></div>
                <div><div style="font-size:11px;color:#6b7280;">Status</div><div style="margin-top:2px;"><span class="badge badge-submitted">Submitted</span></div></div>
              </div>
            </div>
          }
          <div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.2);border-radius:10px;padding:14px;margin-bottom:28px;color:#fbbf24;font-size:13px;text-align:left;">
            💡 <strong>Important:</strong> Save your Application ID to track the status of your application.
          </div>
          <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
            <a routerLink="/track" class="btn-primary" style="padding:12px 24px;">Track Application</a>
            <a routerLink="/slots" class="btn-secondary" style="padding:12px 24px;">View More Slots</a>
          </div>
        </div>
      </div>
    </div>
  `
})
export class SuccessComponent implements OnInit {
  applicationId = signal('');
  application = signal<any>(null);

  constructor(private router: Router) {}

  ngOnInit() {
    const histState = window.history.state;
    if (histState) {
      this.applicationId.set(histState.applicationId || '');
      this.application.set(histState.application || null);
    }
  }
}
