import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { NotificationService } from './core/services/notification.service';
import { HomeService } from './core/services/home.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly home = inject(HomeService);
  readonly notifications = inject(NotificationService);
  readonly sidebarOpen = signal(false);
  readonly notificationsOpen = signal(false);

  readonly navItems = [
    { label: 'Dashboard', icon: 'grid', route: '/dashboard' },
    { label: 'Ambientes', icon: 'rooms', route: '/ambientes' },
    { label: 'Iluminação', icon: 'bulb', route: '/iluminacao' },
    { label: 'Climatização', icon: 'climate', route: '/climatizacao' },
    { label: 'Cozinha', icon: 'oven', route: '/cozinha' },
    { label: 'Banheiro', icon: 'bath', route: '/banheiro' },
    { label: 'Cortinas', icon: 'curtain', route: '/cortinas' },
    { label: 'Automações', icon: 'automation', route: '/automacoes' },
    { label: 'Histórico', icon: 'history', route: '/historico' },
    { label: 'Configurações', icon: 'settings', route: '/configuracoes' }
  ];

  toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }

  toggleNotifications(): void {
    this.notificationsOpen.update((open) => !open);
    if (this.notificationsOpen()) this.notifications.markAllRead();
  }
}
