import { Component, OnInit } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

const GET_PATIENTS = gql`
  query GetPatients {
    patients {
      id
      name
      email
    }
  }
`;

@Component({
  selector: 'app-patients-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h2>Paciensek</h2>
          <p class="subtitle">Regisztralt paciensek listaja</p>
        </div>
        <a routerLink="/patients/register" class="btn btn-primary">
          + Uj paciens
        </a>
      </div>

      <div class="card">
        <div *ngIf="loading" class="loading">
          <span class="spinner"></span> Betoltes...
        </div>

        <div *ngIf="error" class="error-message">
          Hiba: {{ error }}
        </div>

        <div *ngIf="!loading && patients.length === 0" class="empty-state">
          <p>Meg nincsenek regisztralt paciensek</p>
          <a routerLink="/patients/register" class="btn btn-primary">Elso paciens hozzaadasa</a>
        </div>

        <table *ngIf="patients.length > 0" class="data-table">
          <thead>
            <tr>
              <th>Nev</th>
              <th>Email</th>
              <th>Muveletek</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let patient of patients">
              <td class="name-cell">
                <span class="avatar">{{ patient.name.charAt(0) }}</span>
                {{ patient.name }}
              </td>
              <td>{{ patient.email }}</td>
              <td>
                <a class="btn btn-small btn-secondary" routerLink="/appointments">
                  Idopont foglalasa
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 1rem; }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }
    .page-header h2 { margin: 0; color: #1e293b; font-size: 1.75rem; }
    .subtitle { color: #64748b; margin: 0.25rem 0 0 0; }

    .card {
      background: white;
      border-radius: 1rem;
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);
      padding: 1.5rem;
    }

    .btn {
      padding: 0.625rem 1.25rem;
      border-radius: 0.5rem;
      font-weight: 600;
      text-decoration: none;
      border: none;
      cursor: pointer;
      transition: all 0.2s;
      display: inline-block;
    }
    .btn-primary { background: linear-gradient(135deg, #0ea5e9, #8b5cf6); color: white; }
    .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(14,165,233,0.3); }
    .btn-secondary { background: #f1f5f9; color: #475569; }
    .btn-small { padding: 0.375rem 0.75rem; font-size: 0.875rem; }

    .loading { text-align: center; padding: 2rem; color: #64748b; }
    .spinner {
      display: inline-block;
      width: 1rem; height: 1rem;
      border: 2px solid #e2e8f0;
      border-top-color: #0ea5e9;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }

    .error-message { background: #fef2f2; color: #dc2626; padding: 1rem; border-radius: 0.5rem; }
    .empty-state { text-align: center; padding: 3rem; color: #64748b; }

    .data-table {
      width: 100%;
      border-collapse: collapse;
    }
    .data-table th {
      text-align: left;
      padding: 0.75rem;
      border-bottom: 2px solid #e2e8f0;
      color: #64748b;
      font-size: 0.875rem;
      text-transform: uppercase;
    }
    .data-table td {
      padding: 1rem 0.75rem;
      border-bottom: 1px solid #f1f5f9;
    }
    .name-cell {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    .avatar {
      width: 2.5rem; height: 2.5rem;
      background: linear-gradient(135deg, #0ea5e9, #8b5cf6);
      color: white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 600;
    }
  `]
})
export class PatientsListComponent implements OnInit {
  patients: any[] = [];
  loading = true;
  error: string | null = null;

  constructor(private apollo: Apollo) {}

  ngOnInit() {
    this.apollo.watchQuery<any>({
      query: GET_PATIENTS
    }).valueChanges.subscribe({
      next: ({ data, loading }) => {
        this.loading = loading;
        this.patients = data?.patients || [];
      },
      error: (err) => {
        this.loading = false;
        this.error = err.message;
      }
    });
  }
}