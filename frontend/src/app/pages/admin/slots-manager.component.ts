import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-slots-manager',
  standalone: true,
  imports: [CommonModule, RouterLink, DatePipe],
  template: `
    <div class="animate-fade-in">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:32px;flex-wrap:wrap;gap:16px;">
        <div>
          <h1 class="page-title">My Slots</h1>
          <p class="page-subtitle">Manage all your passport verification slots</p>
        </div>
        <a routerLink="/admin/slots/create" class="btn-primary" style="padding:11px 24px;">+ Create New Slot</a>
      </div>

      @if (loading()) {
        <div style="display:flex;justify-content:center;padding:60px;"><div class="spinner"></div></div>
      } @else if (slots().length === 0) {
        <div style="text-align:center;padding:80px;" class="card">
          <div style="font-size:48px;margin-bottom:16px;">📅</div>
          <h3 style="font-size:20px;color:#9ca3af;margin-bottom:8px;">No slots created yet</h3>
          <p style="color:#6b7280;font-size:14px;margin-bottom:24px;">Create your first verification slot to get started.</p>
          <a routerLink="/admin/slots/create" class="btn-primary">Create First Slot</a>
        </div>
      } @else {
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Slot ID</th>
                <th>Title</th>
                <th>Date & Time</th>
                <th>Location</th>
                <th>Document</th>
                <th>Seats</th>
                <th>Fees</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              @for (slot of slots(); track slot._id) {
                <tr>
                  <td style="font-family:'Courier New',monospace;color:#60a5fa;font-weight:700;font-size:12px;">{{ slot.slotId }}</td>
                  <td>
                    <div style="font-weight:600;color:white;max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ slot.title }}</div>
                    <div style="font-size:11px;color:#4b5563;">{{ slot.verificationCenter }}</div>
                  </td>
                  <td>
                    <div style="font-size:13px;color:#d1d5db;">{{ slot.date | date:'MMM dd, yyyy' }}</div>
                    <div style="font-size:11px;color:#6b7280;">{{ slot.startTime }} - {{ slot.endTime }}</div>
                  </td>
                  <td style="color:#9ca3af;font-size:13px;">{{ slot.location }}</td>
                  <td style="font-size:12px;color:#9ca3af;max-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">{{ slot.documentType }}</td>
                  <td>
                    <div style="font-size:13px;color:white;">{{ slot.availableSeats }}/{{ slot.totalCapacity }}</div>
                    <div style="height:4px;background:rgba(31,41,55,0.8);border-radius:2px;margin-top:4px;width:60px;">
                      <div [style.width.%]="((slot.totalCapacity - slot.availableSeats) / slot.totalCapacity) * 100" style="height:100%;background:#3b82f6;border-radius:2px;"></div>
                    </div>
                  </td>
                  <td style="color:#60a5fa;font-weight:600;">₹{{ slot.fees }}</td>
                  <td><span [class]="'badge badge-' + slot.status">{{ slot.status }}</span></td>
                  <td>
                    <div style="display:flex;gap:6px;">
                      <a [routerLink]="['/admin/slots', slot._id, 'edit']" style="padding:5px 10px;font-size:12px;background:rgba(59,130,246,0.15);color:#60a5fa;border:1px solid rgba(59,130,246,0.3);border-radius:6px;text-decoration:none;font-weight:600;white-space:nowrap;">Edit</a>
                      <a [routerLink]="['/admin/slots', slot._id, 'applications']" style="padding:5px 10px;font-size:12px;background:rgba(139,92,246,0.15);color:#a78bfa;border:1px solid rgba(139,92,246,0.3);border-radius:6px;text-decoration:none;font-weight:600;white-space:nowrap;">Apps</a>
                      <button (click)="deleteSlot(slot)" style="padding:5px 10px;font-size:12px;background:rgba(239,68,68,0.1);color:#f87171;border:1px solid rgba(239,68,68,0.25);border-radius:6px;cursor:pointer;font-weight:600;white-space:nowrap;">Delete</button>
                    </div>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `
})
export class SlotsManagerComponent implements OnInit {
  slots = signal<any[]>([]);
  loading = signal(true);

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() { this.loadSlots(); }

  loadSlots() {
    this.loading.set(true);
    this.api.getAdminSlots().subscribe({
      next: (res) => { this.slots.set(res.slots || []); this.loading.set(false); },
      error: () => this.loading.set(false)
    });
  }

  deleteSlot(slot: any) {
    if (!confirm(`Delete slot ${slot.slotId}? This cannot be undone.`)) return;
    this.api.deleteSlot(slot._id).subscribe({
      next: () => this.loadSlots(),
      error: (err) => alert(err.error?.message || 'Error deleting slot.')
    });
  }
}
