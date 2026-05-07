import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-all-applications',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, FormsModule],
  template: `
    <div class="animate-fade-in">
      <div style="margin-bottom:32px;">
        <h1 class="page-title">All Applications</h1>
        <p class="page-subtitle">All applications submitted across your verification slots</p>
      </div>

      <!-- Filters -->
      <div class="glass" style="border-radius:14px;padding:16px 20px;margin-bottom:24px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;">
        <select class="form-input" [(ngModel)]="filters.status" (change)="loadApplications()" style="max-width:180px;">
          <option value="">All Statuses</option>
          <option value="submitted">Submitted</option>
          <option value="under_review">Under Review</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="completed">Completed</option>
        </select>
        <input type="text" class="form-input" [(ngModel)]="filters.slotId" placeholder="Filter by Slot ID" style="max-width:180px;" (keyup.enter)="loadApplications()">
        <button (click)="loadApplications()" class="btn-primary" style="padding:10px 20px;">Apply Filter</button>
        <button (click)="clearFilters()" class="btn-secondary" style="padding:10px 20px;">Clear</button>
        <div style="margin-left:auto;font-size:13px;color:#6b7280;">Total: <strong style="color:white;">{{ total() }}</strong></div>
      </div>

      @if (loading()) {
        <div style="display:flex;justify-content:center;padding:60px;"><div class="spinner"></div></div>
      } @else if (applications().length === 0) {
        <div style="text-align:center;padding:80px;" class="card">
          <div style="font-size:48px;margin-bottom:16px;">📭</div>
          <h3 style="font-size:18px;color:#9ca3af;">No applications found</h3>
        </div>
      } @else {
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>App ID</th>
                <th>Applicant</th>
                <th>Slot</th>
                <th>Passport Type</th>
                <th>Receipt No.</th>
                <th>Fees Paid</th>
                <th>Status</th>
                <th>Submitted</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              @for (app of applications(); track app._id) {
                <tr>
                  <td style="font-family:'Courier New',monospace;color:#60a5fa;font-size:11px;">{{ app.applicationId }}</td>
                  <td>
                    <div style="font-weight:600;color:white;">{{ app.fullName }}</div>
                    <div style="font-size:11px;color:#6b7280;">{{ app.email }}</div>
                  </td>
                  <td>
                    <div style="font-size:12px;color:#a78bfa;font-weight:600;">{{ app.slotId }}</div>
                    @if (app.slot) {
                      <div style="font-size:11px;color:#4b5563;">{{ app.slot.date | date:'MMM dd' }} · {{ app.slot.location }}</div>
                    }
                  </td>
                  <td style="font-size:13px;color:#9ca3af;">{{ app.passportType }}</td>
                  <td style="font-family:'Courier New',monospace;font-size:12px;color:#fbbf24;">{{ app.receiptNumber }}</td>
                  <td style="color:#34d399;font-weight:600;">₹{{ app.feesPaid }}</td>
                  <td>
                    <select class="form-input" style="padding:5px 10px;font-size:12px;min-width:130px;" [(ngModel)]="app.status" (change)="updateStatus(app)">
                      <option value="submitted">Submitted</option>
                      <option value="under_review">Under Review</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                  <td style="font-size:11px;color:#6b7280;">{{ app.createdAt | date:'MMM dd, HH:mm' }}</td>
                  <td>
                    <a [routerLink]="['/admin/slots', app.slot?._id, 'applications']" style="padding:5px 10px;font-size:12px;background:rgba(59,130,246,0.15);color:#60a5fa;border:1px solid rgba(59,130,246,0.3);border-radius:6px;text-decoration:none;font-weight:600;white-space:nowrap;">View Slot</a>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        @if (pages() > 1) {
          <div style="display:flex;justify-content:center;gap:8px;margin-top:20px;">
            @for (p of pageArray(); track p) {
              <button (click)="goToPage(p)" [style.background]="currentPage() === p ? 'rgba(59,130,246,0.3)' : 'rgba(31,41,55,0.5)'" style="padding:8px 14px;border:1px solid rgba(55,65,81,0.5);border-radius:8px;color:white;cursor:pointer;font-size:13px;">{{ p }}</button>
            }
          </div>
        }
      }
    </div>
  `
})
export class AllApplicationsComponent implements OnInit {
  applications = signal<any[]>([]);
  loading = signal(true);
  total = signal(0);
  currentPage = signal(1);
  pages = signal(1);
  filters: any = { status: '', slotId: '' };

  constructor(private api: ApiService) {}

  ngOnInit() { this.loadApplications(); }

  get pageArray(): any {
    return () => Array.from({ length: this.pages() }, (_, i) => i + 1);
  }

  loadApplications(page = 1) {
    this.loading.set(true);
    this.currentPage.set(page);
    const params: any = { page: page.toString(), limit: '20' };
    if (this.filters.status) params.status = this.filters.status;
    if (this.filters.slotId) params.slotId = this.filters.slotId;

    this.api.getAllAdminApplications(params).subscribe({
      next: (res) => {
        this.applications.set(res.applications || []);
        this.total.set(res.total || 0);
        this.pages.set(res.pages || 1);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  updateStatus(app: any) {
    this.api.updateApplicationStatus(app.applicationId, { status: app.status }).subscribe();
  }

  clearFilters() {
    this.filters = { status: '', slotId: '' };
    this.loadApplications();
  }

  goToPage(p: number) { this.loadApplications(p); }
}
