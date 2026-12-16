import { Injectable, inject, signal } from '@angular/core';
import { Automation, Curtain, LightDevice, Telemetry } from '../models/home.models';
import { PersistenceService } from './persistence.service';
import { HistoryService } from './history.service';
import { NotificationService } from './notification.service';

@Injectable({ providedIn: 'root' })
export class HomeService {
  private persistence = inject(PersistenceService);
  private history = inject(HistoryService);
  private notifications = inject(NotificationService);
  private commandSequence = 0;

  readonly lights = signal<LightDevice[]>(this.persistence.get('hometech-lights', [
    { id: 'sala', name: 'Sala', room: 'Sala', on: true, intensity: 70 },
    { id: 'cozinha', name: 'Cozinha', room: 'Cozinha', on: true, intensity: 85 },
    { id: 'quarto', name: 'Quarto', room: 'Quarto', on: false, intensity: 40 },
    { id: 'banheiro', name: 'Banheiro', room: 'Banheiro', on: false, intensity: 60 },
    { id: 'garagem', name: 'Garagem', room: 'Garagem', on: false, intensity: 100 }
  ]));

  readonly ac = signal(this.persistence.get('hometech-ac', { on: true, setpoint: 23, mode: 'auto', ventilation: 'auto', ambient: 26 }));
  readonly oven = signal(this.persistence.get('hometech-oven', { on: false, target: 180, temperature: 25, timer: 0, remaining: 0, preheated: false }));
  readonly shower = signal(this.persistence.get('hometech-shower', { on: false, target: 38, temperature: 24 }));
  readonly bathtub = signal(this.persistence.get('hometech-bathtub', { filling: false, target: 37, temperature: 24, level: 0 }));
  readonly curtains = signal<Curtain[]>(this.persistence.get('hometech-curtains', [
    { id: 'sala', name: 'Sala', position: 100, openTime: '06:30', closeTime: '18:30' },
    { id: 'quarto', name: 'Quarto', position: 30, openTime: '06:30', closeTime: '18:30' }
  ]));
  readonly automations = signal<Automation[]>(this.persistence.get('hometech-automations', [
    { id: 'garage-presence', name: 'Luz da garagem por presença', description: 'Acende a luz ao detectar movimento e desliga após 30 segundos.', enabled: true, frontendOnly: true, icon: 'presence' },
    { id: 'temperature', name: 'Controle térmico automático', description: 'Mantém a temperatura próxima ao setpoint configurado.', enabled: true, frontendOnly: true, icon: 'thermo' },
    { id: 'curtain-schedule', name: 'Cortinas por horário', description: 'Abre às 06:30 e fecha às 18:30.', enabled: true, frontendOnly: false, icon: 'curtain' },
    { id: 'oven-timer', name: 'Desligar forno ao terminar', description: 'Interrompe o forno quando o timer chega a zero.', enabled: true, frontendOnly: false, icon: 'oven' },
    { id: 'bathtub-valve', name: 'Fechar válvula da banheira', description: 'Interrompe o enchimento ao alcançar 100%.', enabled: true, frontendOnly: false, icon: 'water' }
  ]));
  readonly telemetry = signal<Telemetry>({
    temperature: 26.5,
    humidity: 61,
    lux: 640,
    presenceGarage: false,
    ovenTemperature: 25,
    showerTemperature: 24,
    bathtubLevel: 0,
    bathtubTemperature: 24,
    curtainSala: 100,
    curtainQuarto: 30,
    powerWatts: 850,
    time: '06:30'
  });

  readonly garagePresence = signal(false);
  readonly now = signal(new Date());
  readonly connection = signal<'simulada' | 'offline'>('simulada');
  private telemetryTimer?: ReturnType<typeof setInterval>;

  constructor() {
    this.startSimulation();
  }

  private persist(): void {
    this.persistence.set('hometech-lights', this.lights());
    this.persistence.set('hometech-ac', this.ac());
    this.persistence.set('hometech-oven', this.oven());
    this.persistence.set('hometech-shower', this.shower());
    this.persistence.set('hometech-bathtub', this.bathtub());
    this.persistence.set('hometech-curtains', this.curtains());
    this.persistence.set('hometech-automations', this.automations());
  }

  private startSimulation(): void {
    this.telemetryTimer = setInterval(() => {
      this.now.set(new Date());
      const ac = this.ac();
      const oven = this.oven();
      const bathtub = this.bathtub();
      const shower = this.shower();

      if (oven.on) {
        oven.temperature = Math.min(oven.target, oven.temperature + Math.max(1, (oven.target - oven.temperature) * 0.07));
        oven.preheated = oven.temperature >= oven.target - 3;
        if (oven.timer > 0 && oven.remaining > 0) {
          oven.remaining--;
          if (oven.remaining === 0) {
            oven.on = false;
            oven.timer = 0;
            this.history.add('Forno', 'Cozinha', 'automation', 'Timer finalizado: forno desligado automaticamente');
            this.notifications.notify('Timer finalizado', 'O forno foi desligado automaticamente.', 'success');
          }
        }
      } else {
        oven.temperature = Math.max(25, oven.temperature - 0.25);
      }

      if (bathtub.filling) {
        bathtub.level = Math.min(100, bathtub.level + 1.5);
        bathtub.temperature += (bathtub.target - bathtub.temperature) * 0.12;
        if (bathtub.level >= 100) {
          bathtub.filling = false;
          this.history.add('Banheira', 'Banheiro', 'automation', 'Nível máximo alcançado: válvula fechada');
          this.notifications.notify('Banheira cheia', 'A válvula foi fechada automaticamente.', 'warning');
        }
      } else {
        bathtub.temperature += (26 - bathtub.temperature) * 0.03;
      }
      shower.temperature += ((shower.on ? shower.target : 24) - shower.temperature) * 0.18;

      ac.ambient = 26 + Math.sin(Date.now() / 60000) * 0.8;
      const power = 85
        + (ac.on ? 500 : 0)
        + this.lights().filter((light) => light.on).reduce((sum, light) => sum + 12 * light.intensity / 100, 0)
        + (oven.on ? 2400 : 0)
        + (shower.on ? 5500 : 0)
        + (bathtub.filling ? 3000 : 0);

      this.ac.set({ ...ac });
      this.oven.set({ ...oven });
      this.bathtub.set({ ...bathtub });
      this.shower.set({ ...shower });
      this.telemetry.set({
        temperature: ac.ambient,
        humidity: 61 + Math.round(Math.sin(Date.now() / 90000)),
        lux: 640,
        presenceGarage: this.garagePresence(),
        ovenTemperature: oven.temperature,
        showerTemperature: shower.temperature,
        bathtubLevel: bathtub.level,
        bathtubTemperature: bathtub.temperature,
        curtainSala: this.curtains()[0].position,
        curtainQuarto: this.curtains()[1].position,
        powerWatts: Math.round(power),
        time: this.now().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
      });
      this.persist();
    }, 1000);
  }

  setLight(id: LightDevice['id'], on: boolean, intensity?: number): void {
    const lights = this.lights().map((light) => {
      if (light.id !== id) return light;
      const nextIntensity = intensity ?? light.intensity;
      return { ...light, on: intensity === undefined ? on : nextIntensity > 0, intensity: nextIntensity };
    });
    this.lights.set(lights);
    const light = lights.find((item) => item.id === id)!;
    this.sendCommand({ dispositivo: 'luzes', comodo: id, acao: intensity === undefined ? 'energia' : 'intensidade', valor: intensity === undefined ? on : intensity }, `Luz ${light.name}`, light.room);
  }

  setAc(patch: Partial<{ on: boolean; setpoint: number; mode: string; ventilation: string }>): void {
    const next = { ...this.ac(), ...patch };
    this.ac.set(next);
    if ('on' in patch) this.sendCommand({ dispositivo: 'ar', acao: 'energia', valor: next.on }, 'Ar-condicionado', 'Todos');
    if ('setpoint' in patch) this.sendCommand({ dispositivo: 'ar', acao: 'setpoint', valor: next.setpoint }, 'Ar-condicionado', 'Todos');
    if ('mode' in patch) this.sendCommand({ dispositivo: 'ar', acao: 'modo', valor: next.mode }, 'Ar-condicionado', 'Todos');
    if ('ventilation' in patch) this.sendCommand({ dispositivo: 'ar', acao: 'ventilacao', valor: next.ventilation }, 'Ar-condicionado', 'Todos');
    this.persist();
  }

  setOven(patch: Partial<{ on: boolean; target: number; timer: number }>): void {
    const next = { ...this.oven(), ...patch };
    if ('timer' in patch) {
      next.remaining = Math.max(0, patch.timer! * 60);
      if (patch.timer! > 0) next.on = true;
    }
    this.oven.set(next);
    if ('on' in patch) this.sendCommand({ dispositivo: 'forno', acao: 'energia', valor: next.on }, 'Forno', 'Cozinha');
    if ('target' in patch) this.sendCommand({ dispositivo: 'forno', acao: 'temperatura', valor: next.target }, 'Forno', 'Cozinha');
    if ('timer' in patch) this.sendCommand({ dispositivo: 'forno', acao: 'timer', valor: next.timer }, 'Forno', 'Cozinha');
    this.persist();
  }

  setShower(patch: Partial<{ on: boolean; target: number }>): void {
    const next = { ...this.shower(), ...patch };
    this.shower.set(next);
    if ('on' in patch) this.sendCommand({ dispositivo: 'chuveiro', acao: 'energia', valor: next.on }, 'Chuveiro', 'Banheiro');
    if ('target' in patch) this.sendCommand({ dispositivo: 'chuveiro', acao: 'temperatura', valor: next.target }, 'Chuveiro', 'Banheiro');
    this.persist();
  }

  setBathtub(patch: Partial<{ filling: boolean; target: number }>): void {
    const next = { ...this.bathtub(), ...patch };
    if ('filling' in patch) next.filling = patch.filling!;
    this.bathtub.set(next);
    if ('filling' in patch) this.sendCommand({ dispositivo: 'banheira', acao: next.filling ? 'encher' : 'esvaziar', valor: next.filling }, 'Banheira', 'Banheiro');
    if ('target' in patch) this.sendCommand({ dispositivo: 'banheira', acao: 'temperatura', valor: next.target }, 'Banheira', 'Banheiro');
    this.persist();
  }

  drainBathtub(): void {
    this.bathtub.set({ ...this.bathtub(), filling: false, level: 0 });
    this.sendCommand({ dispositivo: 'banheira', acao: 'esvaziar', valor: true }, 'Banheira', 'Banheiro');
    this.persist();
  }

  setCurtain(id: Curtain['id'], position: number): void {
    const curtains = this.curtains().map((curtain) => curtain.id === id ? { ...curtain, position } : curtain);
    this.curtains.set(curtains);
    this.sendCommand({ dispositivo: 'cortinas', comodo: id, acao: 'posicao', valor: position }, `Cortina ${id}`, id === 'sala' ? 'Sala' : 'Quarto');
    this.persist();
  }

  updateCurtainSchedules(): void {
    const curtains = this.curtains();
    this.sendCommand(
      { dispositivo: 'cortinas', acao: 'agenda', valor: { ativo: true, abrir: curtains[0].openTime, fechar: curtains[0].closeTime } },
      'Cortinas',
      'Todos'
    );
    this.persist();
  }

  toggleAutomation(id: string): void {
    this.automations.update((items) => items.map((item) => item.id === id ? { ...item, enabled: !item.enabled } : item));
    const automation = this.automations().find((item) => item.id === id)!;
    this.history.add('Automação', 'Casa', 'automation', `${automation.name}: ${automation.enabled ? 'ativada' : 'desativada'}`);
    this.persist();
  }

  detectGaragePresence(presence: boolean): void {
    this.garagePresence.set(presence);
    if (presence) {
      const automation = this.automations().find((item) => item.id === 'garage-presence');
      if (automation?.enabled) this.setLight('garagem', true, 100);
      this.history.add('PIR Garagem', 'Garagem', 'presence', presence ? 'Presença detectada na garagem' : 'Sem movimento na garagem');
    }
  }

  private sendCommand(command: Omit<import('../models/home.models').HomeCommand, 'id'>, device: string, room: string): void {
    const payload = { id: ++this.commandSequence, ...command };
    this.history.add(device, room, 'command', JSON.stringify(payload));
  }

  getPowerHistory(): number[] {
    return [72, 78, 69, 88, 92, 84, 96, 106, 98, 112, 108, 118];
  }

  getTemperatureHistory(): number[] {
    return [24.2, 24.5, 24.8, 25.1, 25.6, 26.1, 26.5, 26.3, 26.8, 26.5];
  }

  getHumidityHistory(): number[] {
    return [58, 59, 60, 62, 61, 63, 61, 60, 62, 61];
  }
}
