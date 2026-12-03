import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../components/sidebar/sidebar.component';
import { HeaderComponent } from '../components/header/header.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="layout-container">
      <!-- Backdrop móvil -->
      @if (isMobileMenuOpen) {
        <div class="mobile-backdrop" (click)="isMobileMenuOpen = false"></div>
      }

      <!-- Barra lateral dinámica -->
      <app-sidebar
        [(collapsed)]="isSidebarCollapsed"
        [(mobileOpen)]="isMobileMenuOpen"
      ></app-sidebar>

      <!-- Contenedor principal con Header flotante y vista activa -->
      <div class="layout-wrapper">
        <app-header (menuToggle)="isMobileMenuOpen = !isMobileMenuOpen"></app-header>
        <main class="main-content">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `,
  styles: [`
    .layout-container {
      display: flex;
      min-height: 100vh;
      width: 100%;
      max-width: 100vw;
      overflow-x: hidden;
      background-color: var(--bg-main, #f1f5f9);
      position: relative;
    }

    .layout-wrapper {
      flex: 1;
      min-width: 0;
      max-width: 100%;
      display: flex;
      flex-direction: column;
    }

    .main-content {
      flex: 1;
      padding: 24px;
      position: relative;
      min-width: 0;
      overflow-x: hidden;
    }

    .mobile-backdrop {
      display: none;
    }

    @media (max-width: 768px) {
      .main-content {
        padding: 12px;
      }

      .mobile-backdrop {
        display: block;
        position: fixed;
        inset: 0;
        background: rgba(15, 23, 42, 0.55);
        backdrop-filter: blur(2px);
        z-index: 150;
      }
    }
  `]
})
export class MainLayoutComponent {
  isSidebarCollapsed = false;
  isMobileMenuOpen = false;
}
