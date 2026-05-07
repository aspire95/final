import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, DatePipe, TitleCasePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-slot-applications',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe, TitleCasePipe, FormsModule],
  template: `
    <div class="animate-fade-in">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;flex-wrap:wrap;gap:16px;">
        <div>
          <h1 class="page-title">Slot Applications</h1>
          <p class="page-subtitle">{{ slot()?.title }} — {{ slot()?.slotId }}</p>
        </div>
        <a routerLink="/admin/slots" class="btn-secondary">← Back to Slots</a>
      </div>

      @if (slot()) {
        <div class="glass" style="border-radius:14px;padding:16px 20px;margin-bottom:24px;display:flex;gap:24px;flex-wrap:wrap;">
          <div><span style="font-size:12px;color:#6b7280;">Date: </span><span style="color:#d1d5db;font-weight:600;">{{ slot().date | date:'MMM dd, yyyy' }}</span></div>
          <div><span style="font-size:12px;color:#6b7280;">Time: </span><span style="color:#d1d5db;font-weight:600;">{{ slot().startTime }} - {{ slot().endTime }}</span></div>
          <div><span style="font-size:12px;color:#6b7280;">Location: </span><span style="color:#d1d5db;font-weight:600;">{{ slot().location }}</span></div>
          <div><span style="font-size:12px;color:#6b7280;">Seats: </span><span style="color:#60a5fa;font-weight:600;">{{ slot().availableSeats }}/{{ slot().totalCapacity }}</span></div>
          <div><span style="font-size:12px;color:#6b7280;">Applications: </span><span style="color:#a78bfa;font-weight:600;">{{ applications().length }}</span></div>
        </div>
      }

      @if (loading()) {
        <div style="display:flex;justify-content:center;padding:60px;"><div class="spinner"></div></div>
      } @else if (applications().length === 0) {
        <div style="text-align:center;padding:60px;" class="card">
          <div style="font-size:48px;margin-bottom:16px;">📭</div>
          <h3 style="font-size:18px;color:#9ca3af;">No applications yet</h3>
        </div>
      } @else {
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>App ID</th>
                <th>Applicant</th>
                <th>Contact</th>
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
                    <div style="font-size:11px;color:#6b7280;">{{ app.nationality }}</div>
                  </td>
                  <td>
                    <div style="font-size:12px;color:#d1d5db;">{{ app.email }}</div>
                    <div style="font-size:11px;color:#6b7280;">{{ app.phone }}</div>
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
                    <button (click)="viewDetails(app)" style="padding:5px 10px;font-size:12px;background:rgba(59,130,246,0.15);color:#60a5fa;border:1px solid rgba(59,130,246,0.3);border-radius:6px;cursor:pointer;font-weight:600;">View</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }

      <!-- Detail Modal -->
      @if (selectedApp()) {
        <div class="modal-overlay" (click)="closeModal()">
          <div class="modal-content" (click)="$event.stopPropagation()">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:24px;">
              <h2 style="font-size:20px;font-weight:700;color:white;">Application Details</h2>
              <button (click)="closeModal()" style="background:none;border:none;color:#6b7280;font-size:20px;cursor:pointer;">✕</button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;padding-bottom:20px;border-bottom:1px solid rgba(31,41,55,0.5);">
              <div style="font-family:'Courier New',monospace;color:#60a5fa;font-size:16px;font-weight:700;">{{ selectedApp().applicationId }}</div>
              <span [class]="'badge badge-' + selectedApp().status">{{ selectedApp().status }}</span>
            </div>
            <div class="grid-2" style="gap:14px;">
              <div><div style="font-size:11px;color:#6b7280;">Full Name</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().fullName }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Email</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().email }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Phone</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().phone }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Date of Birth</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().dateOfBirth | date:'MMM dd, yyyy' }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Gender</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().gender }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Nationality</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().nationality }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Passport Type</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().passportType }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Passport No.</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;font-family:'Courier New',monospace;">{{ selectedApp().passportNumber || 'N/A' }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Receipt No.</div><div style="color:#fbbf24;font-weight:600;margin-top:2px;font-family:'Courier New',monospace;">{{ selectedApp().receiptNumber }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Fees Paid</div><div style="color:#34d399;font-weight:600;margin-top:2px;">₹{{ selectedApp().feesPaid }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Payment Mode</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().paymentMode }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Payment Date</div><div style="color:#d1d5db;font-weight:500;margin-top:2px;">{{ selectedApp().paymentDate | date:'MMM dd, yyyy' }}</div></div>
            </div>
            @if (selectedApp().address) {
              <div style="margin-top:16px;padding-top:16px;border-top:1px solid rgba(31,41,55,0.5);">
                <div style="font-size:11px;color:#6b7280;margin-bottom:4px;">Address</div>
                <div style="color:#9ca3af;font-size:13px;">{{ selectedApp().address?.street }}, {{ selectedApp().address?.city }}, {{ selectedApp().address?.state }} - {{ selectedApp().address?.pincode }}, {{ selectedApp().address?.country }}</div>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `
})
export class SlotApplicationsComponent implements OnInit {
  slot = signal<any>(null);
  applications = signal<any[]>([]);
  loading = signal(true);
  selectedApp = signal<any>(null);

  constructor(private route: ActivatedRoute, private api: ApiService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getSlotApplications(id).subscribe({
        next: (res) => { this.slot.set(res.slot); this.applications.set(res.applications || []); this.loading.set(false); },
        error: () => this.loading.set(false)
      });
    }
  }

  updateStatus(app: any) {
    this.api.updateApplicationStatus(app.applicationId, { status: app.status }).subscribe();
  }

  viewDetails(app: any) { this.selectedApp.set(app); }
  closeModal() { this.selectedApp.set(null); }
}
