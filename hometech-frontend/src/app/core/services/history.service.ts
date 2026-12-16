import { Injectable, signal } from '@angular/core';
import { HomeEvent } from '../models/home.models';
import { PersistenceService } from './persistence.service';

@Injectable({ providedIn: 'root' })
export class HistoryService {
  readonly events = signal<HomeEvent[]>([]);

  constructor(private persistence: PersistenceService) {
    const saved = this.persistence.get<Array<Omit<HomeEvent, 'time'> & { time: string }>>('hometech-history', []);
    this.events.set(saved.map((event) => ({ ...event, time: new Date(event.time) })));
  }

  add(device: string, room: string, type: HomeEvent['type'], message: string): void {
    const event: HomeEvent = { id: Date.now(), device, room, type, message, time: new Date() };
    const next = [event, ...this.events()].slice(0, 100);
    this.events.set(next);
    this.persistence.set('hometech-history', next);
  }
}
