export interface PantryState {
  lemons: boolean;
  ginger: boolean;
  cucumber: boolean;
  mint: boolean;
  gelatin: boolean;
  hibiscus: boolean;
  stevia: boolean;
}

export interface DayProgress {
  awakeWater: boolean;
  cucumberWater: boolean;
  waterGlasses: number;
  expressGelatin: boolean;
  reducedSalt: boolean;
  avoidSaboteurs: boolean;
  walk: boolean;
}

export interface DayProgressState {
  1: DayProgress;
  2: DayProgress;
  3: DayProgress;
}

export interface MetricsState {
  day1Waist: string;
  day1Weight: string;
  day1Energy: string;
  day4Waist: string;
  day4Weight: string;
  day4Energy: string;
}

export type ActiveTab = 'challenge' | 'calculator' | 'metrics';

export interface Ingredient {
  id: keyof PantryState;
  name: string;
  baseQty: number;
  unit: string;
  details: string;
}
