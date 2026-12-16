import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HomeService } from '../../core/services/home.service';
import { HistoryService } from '../../core/services/history.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  readonly home = inject(HomeService);
  readonly history = inject(HistoryService);

  get activeLights(): number {
    return this.home.lights().filter((light) => light.on).length;
  }

  get sparkPoints(): string {
    const values = this.home.getTemperatureHistory();
    return values.map((value, index) => `${index * 20},${90 - (value - 24) * 12}`).join(' ');
  }

  get powerPoints(): string {
    const values = this.home.getPowerHistory();
    const max = Math.max(...values);
    const min = Math.min(...values);
    return values.map((value, index) => `${index * 22},${85 - ((value - min) / (max - min || 1)) * 68}`).join(' ');
  }
}
