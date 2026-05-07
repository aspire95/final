import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="animate-fade-in">
      <div style="margin-bottom:32px;">
        <h1 class="page-title">Dashboard</h1>
        <p class="page-subtitle">Welcome back, {{ auth.currentUser()?.fullName }} — here's your overview.</p>
      </div>

      @if (loading()) {
        <div style="display:flex;justify-content:center;padding:60px;"><div class="spinner"></div></div>
      } @else if (dashboard()) {
        <!-- Stats Grid -->
        <div class="grid-4" style="margin-bottom:32px;">
          <div class="stat-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <div style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Total Slots</div>
              <div style="width:36px;height:36px;background:rgba(59,130,246,0.15);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;">📅</div>
            </div>
            <div style="font-size:36px;font-weight:800;color:white;">{{ dashboard().totalSlots }}</div>
            <div style="font-size:13px;color:#34d399;margin-top:4px;">{{ dashboard().activeSlots }} Active</div>
          </div>
          <div class="stat-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <div style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Applications</div>
              <div style="width:36px;height:36px;background:rgba(139,92,246,0.15);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;">📝</div>
            </div>
            <div style="font-size:36px;font-weight:800;color:white;">{{ dashboard().totalApplications }}</div>
            <div style="font-size:13px;color:#a78bfa;margin-top:4px;">{{ dashboard().statusBreakdown.submitted }} Submitted</div>
          </div>
          <div class="stat-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <div style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Approved</div>
              <div style="width:36px;height:36px;background:rgba(16,185,129,0.15);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;">✅</div>
            </div>
            <div style="font-size:36px;font-weight:800;color:white;">{{ dashboard().statusBreakdown.approved }}</div>
            <div style="font-size:13px;color:#34d399;margin-top:4px;">{{ dashboard().statusBreakdown.completed }} Completed</div>
          </div>
          <div class="stat-card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">
              <div style="font-size:12px;font-weight:600;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Under Review</div>
              <div style="width:36px;height:36px;background:rgba(245,158,11,0.15);border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;">⏳</div>
            </div>
            <div style="font-size:36px;font-weight:800;color:white;">{{ dashboard().statusBreakdown.under_review }}</div>
            <div style="font-size:13px;color:#fbbf24;margin-top:4px;">{{ dashboard().statusBreakdown.rejected }} Rejected</div>
          </div>
        </div>

        <!-- Quick actions -->
        <div class="grid-2" style="margin-bottom:32px;">
          <a routerLink="/admin/slots/create" class="card" style="padding:24px;display:flex;align-items:center;gap:16px;text-decoration:none;cursor:pointer;">
            <div style="width:48px;height:48px;background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.3);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">➕</div>
            <div>
              <div style="font-size:16px;font-weight:700;color:white;margin-bottom:4px;">Create New Slot</div>
              <div style="font-size:13px;color:#6b7280;">Add a new verification appointment slot</div>
            </div>
          </a>
          <a routerLink="/admin/applications" class="card" style="padding:24px;display:flex;align-items:center;gap:16px;text-decoration:none;cursor:pointer;">
            <div style="width:48px;height:48px;background:rgba(139,92,246,0.15);border:1px solid rgba(139,92,246,0.3);border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;">📋</div>
            <div>
              <div style="font-size:16px;font-weight:700;color:white;margin-bottom:4px;">View Applications</div>
              <div style="font-size:13px;color:#6b7280;">Manage all submitted applications</div>
            </div>
          </a>
        </div>

        <!-- Recent Applications -->
        @if (dashboard().recentApplications?.length > 0) {
          <div class="card" style="padding:0;overflow:hidden;">
            <div style="padding:20px 24px;border-bottom:1px solid rgba(31,41,55,0.5);display:flex;justify-content:space-between;align-items:center;">
              <h3 style="font-size:16px;font-weight:700;color:white;">Recent Applications</h3>
              <a routerLink="/admin/applications" style="font-size:13px;color:#60a5fa;text-decoration:none;font-weight:600;">View All →</a>
            </div>
            <div class="table-container" style="border:none;border-radius:0;">
              <table>
                <thead>
                  <tr>
                    <th>Application ID</th>
                    <th>Applicant</th>
                    <th>Slot</th>
                    <th>Status</th>
                    <th>Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  @for (app of dashboard().recentApplications; track app._id) {
                    <tr>
                      <td style="font-family:'Courier New',monospace;color:#60a5fa;font-size:12px;">{{ app.applicationId }}</td>
                      <td>
                        <div style="font-weight:500;color:white;">{{ app.fullName }}</div>
                        <div style="font-size:12px;color:#6b7280;">{{ app.email }}</div>
                      </td>
                      <td style="color:#9ca3af;font-size:13px;">{{ app.slotId }}</td>
                      <td><span [class]="'badge badge-' + app.status">{{ app.status }}</span></td>
                      <td style="color:#6b7280;font-size:12px;">{{ app.createdAt | date:'MMM dd, HH:mm' }}</td>
                    </tr>
                  }
                </tbody>
              </table>
            </div>
          </div>
        }
      }
    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
  dashboard = signal<any>(null);
  loading = signal(true);

  constructor(private api: ApiService, public auth: AuthService) {}

  ngOnInit() {
    this.api.getDashboard().subscribe({
      next: (res) => { this.dashboard.set(res.dashboard); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }
}
