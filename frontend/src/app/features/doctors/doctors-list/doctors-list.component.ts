import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Apollo, gql } from 'apollo-angular';

const GET_DOCTORS = gql`
  query GetDoctors {
    doctors {
      id
      name
      email
      specialties
    }
  }
`;

@Component({
  selector: 'app-doctors-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h2>Orvosaink</h2>
          <p class="subtitle">Válasszon szakorvosaink közül</p>
        </div>
      </div>

      <div *ngIf="loading" class="loading-container">
        <span class="spinner"></span> Betöltés...
      </div>

      <div *ngIf="error" class="error-message">
        Hiba: {{ error }}
      </div>

      <div class="doctors-grid" *ngIf="!loading">
        <div class="doctor-card" *ngFor="let doctor of doctors">
          <div class="doctor-avatar">
            <span>{{ doctor.name.charAt(0) }}</span>
          </div>
          <div class="doctor-info">
            <h3>{{ doctor.name }}</h3>
            <p class="doctor-email">{{ doctor.email }}</p>
            <div class="specialties">
              <span class="specialty-tag" *ngFor="let spec of doctor.specialties">
                {{ spec }}
              </span>
            </div>
          </div>
          <button class="btn btn-primary" [routerLink]="['/appointments']" [queryParams]="{doctorId: doctor.id}">
            Időpontfoglalás
          </button>
        </div>

        <div *ngIf="doctors.length === 0" class="empty-state">
          <span class="empty-icon">👨‍⚕️</span>
          <p>Még nincsenek regisztrált orvosok</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 2rem; }
    .page-header h2 { margin: 0; color: #1e293b; font-size: 1.75rem; }
    .subtitle { color: #64748b; margin: 0.25rem 0 0 0; }

    .loading-container { text-align: center; padding: 3rem; color: #64748b; }
    .spinner { display: inline-block; width: 1.25rem; height: 1.25rem; border: 2px solid #e2e8f0; border-top-color: #0ea5e9; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .error-message { background: #fef2f2; color: #dc2626; padding: 1rem; border-radius: 0.5rem; }

    .doctors-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem; }

    .doctor-card {
      background: white;
      border-radius: 1rem;
      padding: 1.5rem;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
      display: flex;
      flex-direction: column;
      gap: 1rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .doctor-card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px -8px rgba(0,0,0,0.15); }

    .doctor-avatar {
      width: 4rem;
      height: 4rem;
      border-radius: 50%;
      background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 1.5rem;
      font-weight: 700;
    }

    .doctor-info h3 { margin: 0; color: #1e293b; font-size: 1.125rem; }
    .doctor-email { color: #64748b; font-size: 0.875rem; margin: 0.25rem 0 0.75rem 0; }

    .specialties { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .specialty-tag {
      background: #f0f9ff;
      color: #0369a1;
      padding: 0.25rem 0.75rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .btn {
      padding: 0.75rem 1.25rem;
      border-radius: 0.5rem;
      font-weight: 600;
      border: none;
      cursor: pointer;
      transition: all 0.2s;
      text-decoration: none;
      text-align: center;
      margin-top: auto;
    }
    .btn-primary { background: linear-gradient(135deg, #0ea5e9, #8b5cf6); color: white; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(14,165,233,0.3); }

    .empty-state { grid-column: 1 / -1; text-align: center; padding: 3rem; color: #64748b; }
    .empty-icon { font-size: 3rem; display: block; margin-bottom: 1rem; }
  `]
})
export class DoctorsListComponent implements OnInit {
  doctors: any[] = [];
  loading = true;
  error: string | null = null;

  constructor(private apollo: Apollo) {}

  ngOnInit() {
    this.apollo.watchQuery({ query: GET_DOCTORS }).valueChanges.subscribe({
      next: (result: any) => {
        this.doctors = result.data?.doctors || [];
        this.loading = result.loading;
      },
      error: (err) => {
        this.error = err.message;
        this.loading = false;
      }
    });
  }
}
