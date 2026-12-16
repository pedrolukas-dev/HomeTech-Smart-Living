import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HomeService } from '../../core/services/home.service';
import { HistoryService } from '../../core/services/history.service';

type Section = 'ambientes' | 'iluminacao' | 'climatizacao' | 'cozinha' | 'banheiro' | 'cortinas' | 'automacoes' | 'historico' | 'configuracoes';

@Component({
  selector: 'app-feature-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feature-page.component.html',
  styleUrl: './feature-page.component.css'
})
export class FeaturePageComponent {
  readonly home = inject(HomeService);
  readonly history = inject(HistoryService);
  readonly section = (inject(ActivatedRoute).snapshot.data['section'] ?? 'ambientes') as Section;

  roomFilter = '';
  deviceFilter = '';
  periodFilter = 'all';

  readonly titles: Record<Section, { eyebrow: string; title: string }> = {
    ambientes: { eyebrow: 'Residência', title: 'Ambientes' },
    iluminacao: { eyebrow: 'Dispositivos', title: 'Iluminação' },
    climatizacao: { eyebrow: 'Conforto térmico', title: 'Climatização' },
    cozinha: { eyebrow: 'Cozinha', title: 'Forno inteligente' },
    banheiro: { eyebrow: 'Banheiro', title: 'Água e aquecimento' },
    cortinas: { eyebrow: 'Ambientes', title: 'Cortinas inteligentes' },
    automacoes: { eyebrow: 'Casa inteligente', title: 'Automações' },
    historico: { eyebrow: 'Sistema', title: 'Histórico de atividades' },
    configuracoes: { eyebrow: 'Sistema', title: 'Configurações' }
  };

  get filteredEvents() {
    return this.history.events().filter((event) => {
      const roomMatch = !this.roomFilter || event.room === this.roomFilter;
      const deviceMatch = !this.deviceFilter || event.device === this.deviceFilter;
      const now = Date.now();
      const periodMatch =
        this.periodFilter === 'all'
        || (this.periodFilter === 'hour' && now - event.time.getTime() <= 3600000)
        || (this.periodFilter === 'day' && now - event.time.getTime() <= 86400000);
      return roomMatch && deviceMatch && periodMatch;
    });
  }

  onInputNumber(event: Event): number {
    return Number((event.target as HTMLInputElement).value);
  }

  onScheduleChange(): void {
    this.home.updateCurtainSchedules();
  }
}
