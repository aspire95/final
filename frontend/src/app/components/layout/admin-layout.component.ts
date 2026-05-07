import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <!-- Navbar -->
    <nav class="navbar">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="width:36px;height:36px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:10px;display:flex;align-items:center;justify-content:center;">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <div>
          <span style="font-size:18px;font-weight:800;color:white;">PassVerify</span>
          <span style="font-size:10px;color:#3b82f6;display:block;margin-top:-2px;font-weight:600;letter-spacing:1px;">ADMIN PORTAL</span>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="display:flex;align-items:center;gap:8px;background:rgba(31,41,55,0.5);border:1px solid rgba(55,65,81,0.5);border-radius:10px;padding:8px 14px;">
          <div style="width:28px;height:28px;background:linear-gradient(135deg,#1e40af,#3b82f6);border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:white;">{{ initials() }}</div>
          <div>
            <div style="font-size:13px;font-weight:600;color:white;">{{ auth.currentUser()?.fullName }}</div>
            <div style="font-size:11px;color:#6b7280;">Administrator</div>
          </div>
        </div>
        <button (click)="auth.logout()" class="btn-danger" style="padding:8px 16px;font-size:13px;">Logout</button>
      </div>
    </nav>

    <!-- Sidebar -->
    <aside class="sidebar">
      <div style="margin-bottom:24px;">
        <div style="font-size:10px;color:#4b5563;text-transform:uppercase;letter-spacing:1px;font-weight:700;padding:0 4px;margin-bottom:8px;">Navigation</div>
        <a routerLink="/admin/dashboard" routerLinkActive="active" class="sidebar-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          Dashboard
        </a>
        <a routerLink="/admin/slots" routerLinkActive="active" class="sidebar-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          Manage Slots
        </a>
        <a routerLink="/admin/slots/create" routerLinkActive="active" class="sidebar-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>
          Create Slot
        </a>
        <a routerLink="/admin/applications" routerLinkActive="active" class="sidebar-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
          All Applications
        </a>
      </div>
      <div style="margin-bottom:24px;">
        <div style="font-size:10px;color:#4b5563;text-transform:uppercase;letter-spacing:1px;font-weight:700;padding:0 4px;margin-bottom:8px;">Public Pages</div>
        <a routerLink="/slots" class="sidebar-link" target="_blank">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
          View Public Slots
        </a>
        <a routerLink="/home" class="sidebar-link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          Home Page
        </a>
      </div>
    </aside>

    <!-- Main content -->
    <main class="page-content">
      <router-outlet></router-outlet>
    </main>
  `
})
export class AdminLayoutComponent {
  constructor(public auth: AuthService) {}

  initials(): string {
    const name = this.auth.currentUser()?.fullName || '';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }
}
