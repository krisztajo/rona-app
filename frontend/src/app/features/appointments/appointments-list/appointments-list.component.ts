import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Apollo, gql } from 'apollo-angular';

const GET_DOCTORS = gql`query { doctors { id name specialties } }`;
const GET_PATIENTS = gql`query { patients { id name email } }`;
const BOOK_APPOINTMENT = gql`
  mutation BookAppointment($doctorId: String!, $patientId: String!, $start: String!, $end: String!) {
    bookAppointment(doctorId: $doctorId, patientId: $patientId, start: $start, end: $end) {
      id
      doctorId
      patientId
      start
      end
      status
    }
  }
`;

@Component({
  selector: 'app-appointments-list',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h2>Időpontfoglalás</h2>
        <p class="subtitle">Válasszon orvost és foglaljon időpontot</p>
      </div>

      <div class="booking-grid">
        <div class="card booking-form">
          <h3>Új időpont foglalása</h3>
          
          <form [formGroup]="form" (ngSubmit)="onSubmit()">
            <div class="form-group">
              <label for="doctor">Orvos kiválasztása *</label>
              <select id="doctor" formControlName="doctorId">
                <option value="">-- Válasszon orvost --</option>
                <option *ngFor="let doc of doctors" [value]="doc.id">
                  {{ doc.name }} ({{ doc.specialties.join(', ') }})
                </option>
              </select>
            </div>

            <div class="form-group">
              <label for="patient">Páciens kiválasztása *</label>
              <select id="patient" formControlName="patientId">
                <option value="">-- Válasszon pácienst --</option>
                <option *ngFor="let pat of patients" [value]="pat.id">
                  {{ pat.name }} ({{ pat.email }})
                </option>
              </select>
              <a routerLink="/patients/register" class="helper-link">+ Új páciens regisztrálása</a>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="date">Dátum *</label>
                <input type="date" id="date" formControlName="date" />
              </div>
              <div class="form-group">
                <label for="time">Időpont *</label>
                <select id="time" formControlName="time">
                  <option value="">-- Válasszon --</option>
                  <option value="08:00">08:00</option>
                  <option value="08:30">08:30</option>
                  <option value="09:00">09:00</option>
                  <option value="09:30">09:30</option>
                  <option value="10:00">10:00</option>
                  <option value="10:30">10:30</option>
                  <option value="11:00">11:00</option>
                  <option value="11:30">11:30</option>
                  <option value="14:00">14:00</option>
                  <option value="14:30">14:30</option>
                  <option value="15:00">15:00</option>
                  <option value="15:30">15:30</option>
                  <option value="16:00">16:00</option>
                </select>
              </div>
            </div>

            <div *ngIf="errorMessage" class="error-message">{{ errorMessage }}</div>
            <div *ngIf="successMessage" class="success-message">{{ successMessage }}</div>

            <button type="submit" class="btn btn-primary btn-full" [disabled]="form.invalid || loading">
              <span *ngIf="loading" class="spinner"></span>
              {{ loading ? 'Foglalás...' : 'Időpont foglalása' }}
            </button>
          </form>
        </div>

        <div class="card info-card">
          <h3>📋 Információk</h3>
          <ul class="info-list">
            <li>✓ A foglalás azonnal érvényes</li>
            <li>✓ Email értesítést küldünk</li>
            <li>✓ 24 órával előtte lemondható</li>
            <li>✓ Kérjük, 10 perccel korábban érkezzen</li>
          </ul>
          <div class="contact-info">
            <p><strong>Kapcsolat:</strong></p>
            <p>📞 +36 1 234 5678</p>
            <p>📧 info&#64;medicare-clinic.hu</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .page-header { margin-bottom: 2rem; }
    .page-header h2 { margin: 0; color: #1e293b; font-size: 1.75rem; }
    .subtitle { color: #64748b; margin: 0.25rem 0 0 0; }

    .booking-grid { display: grid; grid-template-columns: 1fr 320px; gap: 1.5rem; }
    @media (max-width: 768px) { .booking-grid { grid-template-columns: 1fr; } }

    .card { background: white; border-radius: 1rem; padding: 1.5rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
    .card h3 { margin: 0 0 1.5rem 0; color: #1e293b; }

    .form-group { margin-bottom: 1.25rem; }
    .form-group label { display: block; margin-bottom: 0.5rem; font-weight: 600; color: #374151; font-size: 0.875rem; }
    .form-group input, .form-group select {
      width: 100%;
      padding: 0.75rem 1rem;
      border: 2px solid #e2e8f0;
      border-radius: 0.5rem;
      font-size: 1rem;
      box-sizing: border-box;
      transition: all 0.2s;
    }
    .form-group input:focus, .form-group select:focus { outline: none; border-color: #0ea5e9; }
    .helper-link { display: block; margin-top: 0.5rem; color: #0ea5e9; font-size: 0.875rem; text-decoration: none; }
    .helper-link:hover { text-decoration: underline; }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }

    .error-message { background: #fef2f2; color: #dc2626; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }
    .success-message { background: #f0fdf4; color: #16a34a; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem; }

    .btn { padding: 0.875rem 1.5rem; border-radius: 0.5rem; font-weight: 600; border: none; cursor: pointer; transition: all 0.2s; display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; }
    .btn-primary { background: linear-gradient(135deg, #0ea5e9, #8b5cf6); color: white; }
    .btn-primary:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(14,165,233,0.3); }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-full { width: 100%; }

    .spinner { width: 1rem; height: 1rem; border: 2px solid rgba(255,255,255,0.3); border-top-color: white; border-radius: 50%; animation: spin 0.8s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }

    .info-card { background: linear-gradient(135deg, #f0f9ff 0%, #faf5ff 100%); }
    .info-list { list-style: none; padding: 0; margin: 0 0 1.5rem 0; }
    .info-list li { padding: 0.5rem 0; color: #475569; font-size: 0.9rem; }
    .contact-info { padding-top: 1rem; border-top: 1px solid #e2e8f0; }
    .contact-info p { margin: 0.25rem 0; color: #64748b; font-size: 0.875rem; }
  `]
})
export class AppointmentsListComponent implements OnInit {
  form: FormGroup;
  doctors: any[] = [];
  patients: any[] = [];
  loading = false;
  errorMessage: string | null = null;
  successMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private apollo: Apollo,
    private route: ActivatedRoute
  ) {
    this.form = this.fb.group({
      doctorId: ['', Validators.required],
      patientId: ['', Validators.required],
      date: ['', Validators.required],
      time: ['', Validators.required],
    });
  }

  ngOnInit() {
    // Load doctors
    this.apollo.watchQuery({ query: GET_DOCTORS }).valueChanges.subscribe({
      next: (result: any) => { this.doctors = result.data?.doctors || []; }
    });

    // Load patients
    this.apollo.watchQuery({ query: GET_PATIENTS }).valueChanges.subscribe({
      next: (result: any) => { this.patients = result.data?.patients || []; }
    });

    // Pre-fill from query params
    this.route.queryParams.subscribe(params => {
      if (params['doctorId']) this.form.patchValue({ doctorId: params['doctorId'] });
      if (params['patientId']) this.form.patchValue({ patientId: params['patientId'] });
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.errorMessage = null;
    this.successMessage = null;

    const { doctorId, patientId, date, time } = this.form.value;
    const start = `${date}T${time}:00`;
    const [hours, minutes] = time.split(':').map(Number);
    const endTime = `${String(hours).padStart(2, '0')}:${String(minutes + 30).padStart(2, '0')}`;
    const end = `${date}T${endTime}:00`;

    this.apollo.mutate({
      mutation: BOOK_APPOINTMENT,
      variables: { doctorId, patientId, start, end }
    }).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Időpont sikeresen lefoglalva!';
        this.form.reset();
      },
      error: (err) => {
        this.loading = false;
        this.errorMessage = err.message;
      }
    });
  }
}
