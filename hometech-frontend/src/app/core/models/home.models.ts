export interface Telemetry {
  temperature: number;
  humidity: number;
  lux: number;
  presenceGarage: boolean;
  ovenTemperature: number;
  showerTemperature: number;
  bathtubLevel: number;
  bathtubTemperature: number;
  curtainSala: number;
  curtainQuarto: number;
  powerWatts: number;
  time: string;
}

export interface LightDevice {
  id: 'sala' | 'cozinha' | 'quarto' | 'banheiro' | 'garagem';
  name: string;
  room: string;
  on: boolean;
  intensity: number;
}

export interface Device {
  id: string;
  name: string;
  category: string;
  on: boolean;
  value?: number;
}

export interface Room {
  id: string;
  name: string;
  icon: string;
  temperature: number;
  devices: number;
  active: number;
}

export interface HomeCommand {
  id: number;
  dispositivo: 'luzes' | 'ar' | 'forno' | 'chuveiro' | 'banheira' | 'cortinas' | 'sistema';
  comodo?: string;
  acao: string;
  valor: boolean | number | string | Record<string, boolean | string>;
}

export interface HomeEvent {
  id: number;
  device: string;
  room: string;
  type: 'command' | 'presence' | 'automation' | 'warning';
  message: string;
  time: Date;
}

export interface Automation {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  frontendOnly: boolean;
  icon: string;
}

export interface Curtain {
  id: 'sala' | 'quarto';
  name: string;
  position: number;
  openTime: string;
  closeTime: string;
}
