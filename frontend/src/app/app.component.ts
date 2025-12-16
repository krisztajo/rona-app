import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <header class="header">
        <div class="logo">
          <span class="logo-icon">🏥</span>
          <h1>MediCare Clinic</h1>
        </div>
        <nav class="nav">
          <a routerLink="/doctors" routerLinkActive="active">
            <span class="nav-icon">👨‍⚕️</span> Orvosok
          </a>
          <a routerLink="/patients" routerLinkActive="active">
            <span class="nav-icon">👤</span> Páciensek
          </a>
          <a routerLink="/appointments" routerLinkActive="active">
            <span class="nav-icon">📅</span> Időpontok
          </a>
        </nav>
      </header>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer">
        <p>© 2025 MediCare Clinic Platform — Minden jog fenntartva</p>
      </footer>
    </div>
  `,
  styles: [`
    :host {
      --primary: #0ea5e9;
      --primary-dark: #0284c7;
      --accent: #8b5cf6;
      --success: #22c55e;
      --warning: #f59e0b;
      --danger: #ef4444;
      --bg: #f8fafc;
      --card-bg: #ffffff;
      --text: #1e293b;
      --text-muted: #64748b;
      --border: #e2e8f0;
      --shadow: 0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -2px rgba(0,0,0,0.1);
    }

    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: var(--bg);
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }

    .header {
      background: linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%);
      color: white;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: var(--shadow);
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }

    .logo-icon {
      font-size: 2rem;
    }

    .logo h1 {
      margin: 0;
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: -0.025em;
    }

    .nav {
      display: flex;
      gap: 0.5rem;
    }

    .nav a {
      color: rgba(255,255,255,0.9);
      text-decoration: none;
      padding: 0.625rem 1rem;
      border-radius: 0.5rem;
      font-weight: 500;
      font-size: 0.875rem;
      transition: all 0.2s ease;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .nav a:hover {
      background: rgba(255,255,255,0.15);
    }

    .nav a.active {
      background: rgba(255,255,255,0.25);
      color: white;
    }

    .nav-icon {
      font-size: 1.125rem;
    }

    .main-content {
      flex: 1;
      max-width: 1200px;
      width: 100%;
      margin: 0 auto;
      padding: 2rem;
    }

    .footer {
      background: var(--card-bg);
      border-top: 1px solid var(--border);
      padding: 1rem 2rem;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.875rem;
    }
  `]
})
export class AppComponent {}
