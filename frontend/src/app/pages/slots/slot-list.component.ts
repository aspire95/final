import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-slot-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, DatePipe],
  template: `
    <div class="hero-bg" style="min-height:100vh;">
      <!-- Navbar -->
      <nav class="navbar">
        <div style="display:flex;align-items:center;gap:12px;">
          <a routerLink="/home" style="display:flex;align-items:center;gap:12px;text-decoration:none;">
            <div style="width:36px;height:36px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:10px;display:flex;align-items:center;justify-content:center;">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            </div>
            <span style="font-size:18px;font-weight:800;color:white;">PassVerify</span>
          </a>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <a routerLink="/track" class="btn-secondary" style="padding:8px 16px;font-size:13px;">Track Application</a>
          @if (auth.isAuthenticated()) {
            <a [routerLink]="auth.isAdmin() ? '/admin/dashboard' : '/slots'" class="btn-primary" style="padding:8px 16px;font-size:13px;">Dashboard</a>
            <button (click)="auth.logout()" class="btn-danger" style="padding:8px 16px;font-size:13px;">Logout</button>
          } @else {
            <a routerLink="/login" class="btn-secondary" style="padding:8px 16px;font-size:13px;">Login</a>
          }
        </div>
      </nav>

      <div style="padding:96px 40px 60px;max-width:1200px;margin:0 auto;">
        <!-- Header -->
        <div style="margin-bottom:32px;">
          <h1 class="page-title" style="margin-bottom:8px;">Available Verification Slots</h1>
          <p style="color:#6b7280;font-size:15px;">Choose a convenient slot for your passport document verification appointment</p>
        </div>

        <!-- Filters -->
        <div class="glass" style="border-radius:16px;padding:20px;margin-bottom:28px;display:flex;gap:16px;flex-wrap:wrap;align-items:center;">
          <select class="form-input" [(ngModel)]="filters.documentType" (change)="loadSlots()" style="max-width:220px;">
            <option value="">All Document Types</option>
            <option value="Passport">Passport</option>
            <option value="Travel Document">Travel Document</option>
            <option value="Emergency Certificate">Emergency Certificate</option>
            <option value="Both Passport and Travel Document">Both</option>
          </select>
          <input type="date" class="form-input" [(ngModel)]="filters.date" (change)="loadSlots()" style="max-width:180px;">
          <button (click)="clearFilters()" class="btn-secondary" style="padding:10px 20px;">Clear</button>
        </div>

        <!-- Slots grid -->
        @if (loading()) {
          <div style="display:flex;justify-content:center;padding:80px;">
            <div class="spinner"></div>
          </div>
        } @else if (slots().length === 0) {
          <div style="text-align:center;padding:80px;color:#6b7280;">
            <div style="font-size:48px;margin-bottom:16px;">📭</div>
            <h3 style="font-size:20px;color:#9ca3af;margin-bottom:8px;">No slots available</h3>
            <p style="font-size:14px;">Check back later or adjust your filters.</p>
          </div>
        } @else {
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:20px;">
            @for (slot of slots(); track slot._id) {
              <div class="slot-card" (click)="applyForSlot(slot)">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px;">
                  <div>
                    <div style="font-size:11px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:1px;margin-bottom:4px;">{{ slot.slotId }}</div>
                    <h3 style="font-size:17px;font-weight:700;color:white;line-height:1.3;">{{ slot.title }}</h3>
                  </div>
                  <span class="badge badge-active">Active</span>
                </div>

                <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;">
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:16px;">📅</span>
                    <div>
                      <div style="font-size:11px;color:#6b7280;">Date</div>
                      <div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ slot.date | date:'MMM dd, yyyy' }}</div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:16px;">🕐</span>
                    <div>
                      <div style="font-size:11px;color:#6b7280;">Time</div>
                      <div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ slot.startTime }} - {{ slot.endTime }}</div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:16px;">📍</span>
                    <div>
                      <div style="font-size:11px;color:#6b7280;">Location</div>
                      <div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ slot.location }}</div>
                    </div>
                  </div>
                  <div style="display:flex;align-items:center;gap:8px;">
                    <span style="font-size:16px;">🏛️</span>
                    <div>
                      <div style="font-size:11px;color:#6b7280;">Center</div>
                      <div style="font-size:13px;color:#d1d5db;font-weight:500;">{{ slot.verificationCenter }}</div>
                    </div>
                  </div>
                </div>

                <div style="border-top:1px solid rgba(31,41,55,0.5);padding-top:14px;display:flex;justify-content:space-between;align-items:center;">
                  <div>
                    <span style="font-size:12px;color:#6b7280;">Document: </span>
                    <span style="font-size:12px;color:#9ca3af;font-weight:500;">{{ slot.documentType }}</span>
                  </div>
                  <div style="display:flex;align-items:center;gap:12px;">
                    <div style="text-align:right;">
                      <div style="font-size:11px;color:#6b7280;">Seats</div>
                      <div style="font-size:13px;color:{{ slot.availableSeats > 5 ? '#34d399' : '#fbbf24' }};font-weight:700;">{{ slot.availableSeats }}/{{ slot.totalCapacity }}</div>
                    </div>
                    <div>
                      <div style="font-size:11px;color:#6b7280;">Fees</div>
                      <div style="font-size:14px;color:#60a5fa;font-weight:700;">₹{{ slot.fees }}</div>
                    </div>
                  </div>
                </div>

                <div style="margin-top:14px;">
                  <button class="btn-primary" style="width:100%;" [disabled]="slot.availableSeats <= 0">
                    {{ slot.availableSeats <= 0 ? '⛔ Fully Booked' : 'Apply for This Slot →' }}
                  </button>
                </div>
              </div>
            }
          </div>
        }
      </div>
    </div>
  `
})
export class SlotListComponent implements OnInit {
  slots = signal<any[]>([]);
  loading = signal(true);
  filters: any = { documentType: '', date: '' };

  constructor(private api: ApiService, public auth: AuthService, private router: Router) {}

  ngOnInit() { this.loadSlots(); }

  loadSlots() {
    this.loading.set(true);
    const params: any = { status: 'active' };
    if (this.filters.documentType) params.documentType = this.filters.documentType;
    if (this.filters.date) params.date = this.filters.date;

    this.api.getSlots(params).subscribe({
      next: (res) => { this.slots.set(res.slots || []); this.loading.set(false); },
      error: () => { this.loading.set(false); }
    });
  }

  clearFilters() {
    this.filters = { documentType: '', date: '' };
    this.loadSlots();
  }

  applyForSlot(slot: any) {
    if (slot.availableSeats > 0) {
      this.router.navigate(['/slots', slot._id, 'apply']);
    }
  }
}
