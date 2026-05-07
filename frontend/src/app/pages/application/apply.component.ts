import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-apply',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, DatePipe],
  template: `
    <div class="hero-bg" style="min-height:100vh;">
      <nav class="navbar">
        <a routerLink="/slots" style="display:flex;align-items:center;gap:12px;text-decoration:none;">
          <div style="width:36px;height:36px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:10px;display:flex;align-items:center;justify-content:center;">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <span style="font-size:18px;font-weight:800;color:white;">PassVerify</span>
        </a>
        <a routerLink="/slots" class="btn-secondary" style="padding:8px 16px;font-size:13px;">← Back to Slots</a>
      </nav>

      <div style="padding:96px 40px 60px;max-width:900px;margin:0 auto;">
        @if (slot()) {
          <!-- Slot info banner -->
          <div class="glass" style="border-radius:16px;padding:20px 24px;margin-bottom:32px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
            <div>
              <div style="font-size:11px;color:#6b7280;font-weight:600;text-transform:uppercase;letter-spacing:1px;">Applying for Slot: {{ slot().slotId }}</div>
              <h2 style="font-size:20px;font-weight:700;color:white;margin-top:4px;">{{ slot().title }}</h2>
            </div>
            <div style="display:flex;gap:24px;flex-wrap:wrap;">
              <div><div style="font-size:11px;color:#6b7280;">Date</div><div style="color:#d1d5db;font-size:14px;font-weight:600;">{{ slot().date | date:'MMM dd, yyyy' }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Time</div><div style="color:#d1d5db;font-size:14px;font-weight:600;">{{ slot().startTime }} - {{ slot().endTime }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Location</div><div style="color:#d1d5db;font-size:14px;font-weight:600;">{{ slot().location }}</div></div>
              <div><div style="font-size:11px;color:#6b7280;">Fees</div><div style="color:#60a5fa;font-size:16px;font-weight:700;">₹{{ slot().fees }}</div></div>
            </div>
          </div>
        }

        <!-- Application Form -->
        <div class="glass" style="border-radius:20px;padding:36px;">
          <h1 style="font-size:24px;font-weight:800;color:white;margin-bottom:6px;">Application Form</h1>
          <p style="color:#6b7280;font-size:14px;margin-bottom:32px;">Fill in your details accurately. All fields marked with * are mandatory.</p>

          @if (error()) {
            <div style="background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.3);border-radius:10px;padding:14px 16px;margin-bottom:24px;color:#f87171;font-size:14px;">
              ⚠️ {{ error() }}
            </div>
          }

          <form (ngSubmit)="onSubmit()" #applyForm="ngForm">
            <!-- Section: Personal Information -->
            <div style="margin-bottom:28px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;">
                <div style="width:28px;height:28px;background:rgba(59,130,246,0.15);border:1px solid rgba(59,130,246,0.3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;">👤</div>
                <h3 style="font-size:15px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.5px;">Personal Information</h3>
              </div>
              <div class="grid-2" style="gap:16px;">
                <div class="form-group">
                  <label class="form-label">Full Name *</label>
                  <input type="text" class="form-input" [(ngModel)]="form.fullName" name="fullName" placeholder="As per passport" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Date of Birth *</label>
                  <input type="date" class="form-input" [(ngModel)]="form.dateOfBirth" name="dob" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Gender *</label>
                  <select class="form-input" [(ngModel)]="form.gender" name="gender" required>
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Nationality *</label>
                  <input type="text" class="form-input" [(ngModel)]="form.nationality" name="nationality" placeholder="e.g. Indian" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Email Address *</label>
                  <input type="email" class="form-input" [(ngModel)]="form.email" name="email" placeholder="your@email.com" required>
                </div>
                <div class="form-group">
                  <label class="form-label">Phone Number *</label>
                  <input type="tel" class="form-input" [(ngModel)]="form.phone" name="phone" placeholder="+91 XXXXX XXXXX" required>
                </div>
              </div>
            </div>

            <!-- Section: Address -->
            <div style="margin-bottom:28px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;">
                <div style="width:28px;height:28px;background:rgba(139,92,246,0.15);border:1px solid rgba(139,92,246,0.3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;">📍</div>
                <h3 style="font-size:15px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.5px;">Address Details</h3>
              </div>
              <div class="form-group" style="margin-bottom:16px;">
                <label class="form-label">Street Address</label>
                <input type="text" class="form-input" [(ngModel)]="form.address.street" name="street" placeholder="House No, Street Name">
              </div>
              <div class="grid-2" style="gap:16px;">
                <div class="form-group">
                  <label class="form-label">City</label>
                  <input type="text" class="form-input" [(ngModel)]="form.address.city" name="city" placeholder="City">
                </div>
                <div class="form-group">
                  <label class="form-label">State</label>
                  <input type="text" class="form-input" [(ngModel)]="form.address.state" name="state" placeholder="State">
                </div>
                <div class="form-group">
                  <label class="form-label">PIN Code</label>
                  <input type="text" class="form-input" [(ngModel)]="form.address.pincode" name="pincode" placeholder="6-digit PIN">
                </div>
                <div class="form-group">
                  <label class="form-label">Country</label>
                  <input type="text" class="form-input" [(ngModel)]="form.address.country" name="country" placeholder="Country" value="India">
                </div>
              </div>
            </div>

            <!-- Section: Passport/Document Info -->
            <div style="margin-bottom:28px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;">
                <div style="width:28px;height:28px;background:rgba(245,158,11,0.15);border:1px solid rgba(245,158,11,0.3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;">🛂</div>
                <h3 style="font-size:15px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.5px;">Passport / Document Information</h3>
              </div>
              <div class="grid-2" style="gap:16px;">
                <div class="form-group">
                  <label class="form-label">Passport Type *</label>
                  <select class="form-input" [(ngModel)]="form.passportType" name="passportType" required>
                    <option value="">Select Type</option>
                    <option>Regular</option>
                    <option>Official</option>
                    <option>Diplomatic</option>
                    <option>Emergency Certificate</option>
                    <option>Travel Document</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Document Type *</label>
                  <select class="form-input" [(ngModel)]="form.documentType" name="documentType" required>
                    <option value="">Select Document</option>
                    <option>Passport</option>
                    <option>Travel Document</option>
                    <option>Emergency Certificate</option>
                    <option>Both Passport and Travel Document</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Passport Number (if existing)</label>
                  <input type="text" class="form-input" [(ngModel)]="form.passportNumber" name="passportNo" placeholder="e.g. A1234567" style="text-transform:uppercase;">
                </div>
              </div>
            </div>

            <!-- Section: Payment Details -->
            <div style="margin-bottom:32px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:20px;">
                <div style="width:28px;height:28px;background:rgba(16,185,129,0.15);border:1px solid rgba(16,185,129,0.3);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:13px;">💳</div>
                <h3 style="font-size:15px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.5px;">Payment Information</h3>
              </div>
              <div class="grid-2" style="gap:16px;">
                <div class="form-group">
                  <label class="form-label">Receipt Number *</label>
                  <input type="text" class="form-input" [(ngModel)]="form.receiptNumber" name="receiptNo" placeholder="e.g. REC20241234" required style="text-transform:uppercase;">
                </div>
                <div class="form-group">
                  <label class="form-label">Fees Paid (₹) *</label>
                  <input type="number" class="form-input" [(ngModel)]="form.feesPaid" name="feesPaid" placeholder="Amount in INR" required min="0">
                </div>
                <div class="form-group">
                  <label class="form-label">Payment Mode *</label>
                  <select class="form-input" [(ngModel)]="form.paymentMode" name="paymentMode" required>
                    <option value="">Select Mode</option>
                    <option>Online</option>
                    <option>Challan</option>
                    <option>DD</option>
                    <option>Card</option>
                    <option>UPI</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Payment Date *</label>
                  <input type="date" class="form-input" [(ngModel)]="form.paymentDate" name="paymentDate" required>
                </div>
              </div>
            </div>

            <!-- Declaration -->
            <div style="background:rgba(59,130,246,0.05);border:1px solid rgba(59,130,246,0.15);border-radius:12px;padding:16px;margin-bottom:28px;">
              <p style="color:#9ca3af;font-size:13px;line-height:1.7;">
                ✅ I hereby declare that the information provided above is true and correct to the best of my knowledge. I understand that any false information may lead to rejection of my application.
              </p>
            </div>

            <button type="submit" class="btn-primary" style="width:100%;padding:14px;font-size:15px;" [disabled]="loading()">
              @if (loading()) {
                <span style="display:flex;align-items:center;gap:8px;justify-content:center;">
                  <span class="spinner" style="width:20px;height:20px;border-width:2px;"></span> Submitting Application...
                </span>
              } @else {
                Submit Application →
              }
            </button>
          </form>
        </div>
      </div>
    </div>
  `
})
export class ApplyComponent implements OnInit {
  slot = signal<any>(null);
  loading = signal(false);
  error = signal('');

  form: any = {
    fullName: '', email: '', phone: '', dateOfBirth: '', gender: '', nationality: '',
    address: { street: '', city: '', state: '', pincode: '', country: 'India' },
    passportType: '', passportNumber: '', documentType: '',
    receiptNumber: '', feesPaid: null, paymentMode: '', paymentDate: ''
  };

  constructor(private route: ActivatedRoute, private api: ApiService, private router: Router) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.api.getSlot(id).subscribe({
        next: (res) => this.slot.set(res.slot),
        error: () => this.error.set('Slot not found.')
      });
    }
  }

  onSubmit() {
    const { fullName, email, phone, dateOfBirth, gender, nationality, passportType, documentType, receiptNumber, feesPaid, paymentMode, paymentDate } = this.form;
    if (!fullName || !email || !phone || !dateOfBirth || !gender || !nationality || !passportType || !documentType || !receiptNumber || !feesPaid || !paymentMode || !paymentDate) {
      this.error.set('Please fill in all required fields.');
      return;
    }

    this.loading.set(true);
    this.error.set('');

    const payload = { ...this.form, slotId: this.slot().slotId };
    this.api.submitApplication(payload).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.router.navigate(['/application/success'], {
          state: { applicationId: res.applicationId, application: res.application }
        });
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err.error?.message || 'Failed to submit application.');
      }
    });
  }
}
