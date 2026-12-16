import { Injectable, signal } from '@angular/core';

export interface NotificationItem {
  id: number;
  title: string;
  detail: string;
  tone: 'info' | 'warning' | 'success';
  read: boolean;
  time: Date;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly notifications = signal<NotificationItem[]>([
    { id: 1, title: 'Sistema iniciado', detail: 'Todos os dispositivos simulados estão disponíveis', tone: 'success', read: false, time: new Date() }
  ]);

  notify(title: string, detail: string, tone: NotificationItem['tone'] = 'info'): void {
    this.notifications.update((items) => [
      { id: Date.now(), title, detail, tone, read: false, time: new Date() },
      ...items
    ].slice(0, 20));
  }

  unreadCount = () => this.notifications().filter((item) => !item.read).length;

  markAllRead(): void {
    this.notifications.update((items) => items.map((item) => ({ ...item, read: true })));
  }
}
