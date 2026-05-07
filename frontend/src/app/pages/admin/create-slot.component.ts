import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-create-slot',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe],
  template: `
    <div class="animate-fade-in" style="max-width:760px;">
      <div style="margin-bottom:32px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <h1 class="page-title">{{ isEdit() ? 'Edit Slot' : 'Create New Slot' }}</h1>
          <p class="page-subtitle">{{ isEdit() ? 'Update the slot details below' : 'Add a new passport document verification slot' }}</p>
        </div>
        <a routerLink="/admin/slots" class="btn-secondary">← Back to Slots</a>
      </div>

      @if (success()) {
        <div style="background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.3);border-radius:12px;padding:16px;margin-bottom:24px;color:#34d399;font-size:14px;">
          ✅ Slot {{ isEdit() ? 'updated' : 'created' }} successfully!
        </div>
      }
      @if (error()) {
        <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:12px;padding:16px;margin-bottom:24px;color:#f87171;font-size:14px;">
          ⚠️ {{ error() }}
        </div>
      }

      <div class="glass" style="border-radius:20px;padding:36px;">
        <form (ngSubmit)="onSubmit()">
          <!-- Basic Details -->
          <div style="margin-bottom:28px;">
            <h3 style="font-size:13px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:18px;display:flex;align-items:center;gap:8px;">
              <span style="font-size:16px;">📋</span> Basic Slot Information
            </h3>
            <div class="grid-2" style="gap:16px;margin-bottom:16px;">
              <div class="form-group">
                <label class="form-label">Slot ID * <small style="color:#4b5563;text-transform:none;letter-spacing:0;">(unique, e.g. SLOT-001)</small></label>
                <input type="text" class="form-input" [(ngModel)]="form.slotId" name="slotId" placeholder="SLOT-001" required [disabled]="isEdit()" style="text-transform:uppercase;">
              </div>
              <div class="form-group">
                <label class="form-label">Slot Title *</label>
                <input type="text" class="form-input" [(ngModel)]="form.title" name="title" placeholder="e.g. Passport Verification - Batch 1" required>
              </div>
            </div>
            <div class="form-group" style="margin-bottom:16px;">
              <label class="form-label">Document Type *</label>
              <select class="form-input" [(ngModel)]="form.documentType" name="documentType" required>
                <option value="">Select Document Type</option>
                <option>Passport</option>
                <option>Travel Document</option>
                <option>Emergency Certificate</option>
                <option>Both Passport and Travel Document</option>
              </select>
            </div>
          </div>

          <!-- Date & Time -->
          <div style="margin-bottom:28px;">
            <h3 style="font-size:13px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:18px;display:flex;align-items:center;gap:8px;">
              <span style="font-size:16px;">🕐</span> Date & Time
            </h3>
            <div class="grid-3" style="gap:16px;">
              <div class="form-group">
                <label class="form-label">Date *</label>
                <input type="date" class="form-input" [(ngModel)]="form.date" name="date" required>
              </div>
              <div class="form-group">
                <label class="form-label">Start Time *</label>
                <input type="time" class="form-input" [(ngModel)]="form.startTime" name="startTime" required>
              </div>
              <div class="form-group">
                <label class="form-label">End Time *</label>
                <input type="time" class="form-input" [(ngModel)]="form.endTime" name="endTime" required>
              </div>
            </div>
          </div>

          <!-- Location -->
          <div style="margin-bottom:28px;">
            <h3 style="font-size:13px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:18px;display:flex;align-items:center;gap:8px;">
              <span style="font-size:16px;">📍</span> Location Details
            </h3>
            <div class="grid-2" style="gap:16px;margin-bottom:16px;">
              <div class="form-group">
                <label class="form-label">Location / City *</label>
                <input type="text" class="form-input" [(ngModel)]="form.location" name="location" placeholder="e.g. New Delhi" required>
              </div>
              <div class="form-group">
                <label class="form-label">Verification Center *</label>
                <input type="text" class="form-input" [(ngModel)]="form.verificationCenter" name="center" placeholder="e.g. PSK Connaught Place" required>
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Full Address</label>
              <input type="text" class="form-input" [(ngModel)]="form.address" name="address" placeholder="Complete address with building, floor, etc.">
            </div>
          </div>

          <!-- Capacity & Fees -->
          <div style="margin-bottom:28px;">
            <h3 style="font-size:13px;font-weight:700;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;margin-bottom:18px;display:flex;align-items:center;gap:8px;">
              <span style="font-size:16px;">💼</span> Capacity & Fees
            </h3>
            <div class="grid-3" style="gap:16px;">
              <div class="form-group">
                <label class="form-label">Total Capacity *</label>
                <input type="number" class="form-input" [(ngModel)]="form.totalCapacity" name="capacity" placeholder="e.g. 50" required min="1">
              </div>
              <div class="form-group">
                <label class="form-label">Fees (₹) *</label>
                <input type="number" class="form-input" [(ngModel)]="form.fees" name="fees" placeholder="e.g. 1500" required min="0">
              </div>
              <div class="form-group">
                <label class="form-label">Status</label>
                <select class="form-input" [(ngModel)]="form.status" name="status">
                  <option value="active">Active</option>
                  <option value="closed">Closed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Instructions -->
          <div style="margin-bottom:32px;">
            <div class="form-group">
              <label class="form-label">Instructions for Applicants</label>
              <textarea class="form-input" [(ngModel)]="form.instructions" name="instructions" placeholder="Enter any special instructions or requirements for applicants..." rows="3" style="resize:vertical;"></textarea>
            </div>
          </div>

          <div style="display:flex;gap:12px;">
            <button type="submit" class="btn-primary" style="padding:12px 32px;" [disabled]="loading()">
              @if (loading()) { Saving... } @else { {{ isEdit() ? 'Update Slot' : 'Create Slot' }} → }
            </button>
            <a routerLink="/admin/slots" class="btn-secondary" style="padding:12px 24px;">Cancel</a>
          </div>
        </form>
      </div>
    </div>
  `
})
export class CreateSlotComponent implements OnInit {
  isEdit = signal(false);
  loading = signal(false);
  error = signal('');
  success = signal(false);
  slotMongoId = '';

  form: any = {
    slotId: '', title: '', date: '', startTime: '', endTime: '',
    location: '', address: '', verificationCenter: '', documentType: '',
    totalCapacity: null, fees: null, currency: 'INR', instructions: '', status: 'active'
  };

  constructor(private route: ActivatedRoute, private api: ApiService, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'create') {
      this.isEdit.set(true);
      this.slotMongoId = id;
      this.api.getSlot(id).subscribe({
        next: (res) => {
          const s = res.slot;
          this.form = {
            slotId: s.slotId, title: s.title,
            date: new Date(s.date).toISOString().split('T')[0],
            startTime: s.startTime, endTime: s.endTime,
            location: s.location, address: s.address || '',
            verificationCenter: s.verificationCenter,
            documentType: s.documentType,
            totalCapacity: s.totalCapacity, fees: s.fees,
            currency: s.currency, instructions: s.instructions || '',
            status: s.status
          };
        }
      });
    }
  }

  onSubmit() {
    const required = ['slotId', 'title', 'date', 'startTime', 'endTime', 'location', 'verificationCenter', 'documentType', 'totalCapacity', 'fees'];
    for (const f of required) {
      if (!this.form[f]) {
        this.error.set(`Please fill in: ${f}`);
        return;
      }
    }
    this.loading.set(true);
    this.error.set('');

    const obs = this.isEdit()
      ? this.api.updateSlot(this.slotMongoId, this.form)
      : this.api.createSlot(this.form);

    obs.subscribe({
      next: () => {
        this.loading.set(false);
        this.success.set(true);
        setTimeout(() => this.router.navigate(['/admin/slots']), 1500);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Error saving slot.');
      }
    });
  }
}
