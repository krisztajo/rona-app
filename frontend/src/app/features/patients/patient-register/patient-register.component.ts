import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { Apollo, gql } from 'apollo-angular';
import { CommonModule } from '@angular/common';

const REGISTER_PATIENT = gql`
  mutation RegisterPatient($name: String!, $email: String!) {
    registerPatient(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

@Component({
  selector: 'app-patient-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <a routerLink="/patients" class="back-link">&#8592; Vissza</a>
        <h2>Uj paciens regisztracio</h2>
        <p class="subtitle">Kerem toeltse ki az alabbi adatokat</p>
      </div>

      <div class="card form-card">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="name">Teljes nev *</label>
            <input
              id="name"
              type="text"
              formControlName="name"
              placeholder="pl. Kovacs Janos"
              [class.invalid]="form.get('name')?.invalid && form.get('name')?.touched"
            />
            <span class="error" *ngIf="form.get('name')?.hasError('required') && form.get('name')?.touched">
              A nev megadasa koetelezoe
            </span>
          </div>

          <div class="form-group">
            <label for="email">Email cim *</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              placeholder="pl. kovacs.janos&#64;email.hu"
              [class.invalid]="form.get('email')?.invalid && form.get('email')?.touched"
            />
            <span class="error" *ngIf="form.get('email')?.hasError('required') && form.get('email')?.touched">
              Az email megadasa koetelezoe
            </span>
            <span class="error" *ngIf="form.get('email')?.hasError('email') && form.get('email')?.touched">
              Ervenytelen email formatum
            </span>
          </div>

          <div *ngIf="errorMessage" class="error-message">
            {{ errorMessage }}
          </div>

          <div *ngIf="successMessage" class="success-message">
            {{ successMessage }}
          </div>

          <div class="form-actions">
            <button type="button" class="btn btn-secondary" routerLink="/patients">Megse</button>
            <button type="submit" class="btn btn-primary" [disabled]="form.invalid || loading">
              <span *ngIf="loading" class="spinner"></span>
              {{ loading ? 'Mentes...' : 'Paciens regisztralasa' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 1rem; }
    .page-header { margin-bottom: 1.5rem; }
    .page-header h2 { margin: 0.5rem 0 0.25rem 0; color: #1e293b; font-size: 1.75rem; }
    .subtitle { color: #64748b; margin: 0; }
    .back-link { color: #0ea5e9; text-decoration: none; font-size: 0.875rem; }
    .back-link:hover { text-decoration: underline; }

    .card { background: white; border-radius: 1rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); padding: 2rem; }
    .form-card { max-width: 500px; }

    .form-group { margin-bottom: 1.5rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #374151; font-size: 0.875rem; }
    .form-group input {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 2px solid #e2e8f0;
      border-radius: 0.5rem;
      font-size: 1rem;
      transition: all 0.2s;
      box-sizing: border-box;
    }
    .form-group input:focus { outline: none; border-color: #0ea5e9; box-shadow: 0 0 0 3px rgba(14,165,233,0.1); }
    .form-group input.invalid { border-color: #ef4444; }
    .error { color: #ef4444; font-size: 0.75rem; margin-top: 0.25rem; display: block; }

    .error-message { background: #fef2f2; color: #dc2626; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }
    .success-message { background: #f0fdf4; color: #16a34a; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }

    .form-actions { display: flex; gap: 1rem; justify-content: flex-end; margin-top: 2rem; }
    .btn { padding: 0.75rem 1.5rem; border-radius: 0.5rem; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; gap: 0.5rem; }
    .btn-primary { background: linear-gradient(135deg, #0ea5e9, #8b5cf6); color: white; }
    .btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(14,165,233,0.3); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary { background: #f1f5f9; color: #475569; }

    .spinner { width: 1rem; height: 1rem; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class PatientRegisterComponent {
  form: FormGroup;
  loading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private apollo: Apollo,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const { name, email } = this.form.value;

    this.apollo.mutate({
      mutation: REGISTER_PATIENT,
      variables: { name, email }
    }).subscribe({
      next: (result: any) => {
        this.loading = false;
        this.successMessage = 'Paciens sikeresen regisztralva: ' + result.data.registerPatient.name;
        setTimeout(() => this.router.navigate(['/patients']), 1500);
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.message;
      }
    });
  }
}