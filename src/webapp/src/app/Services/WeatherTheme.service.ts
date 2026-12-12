import { Injectable, signal } from '@angular/core';

export type WeatherCondition = 'unknown' | 'rain' | 'dry';

/** Shared weather state so the page background can follow the weather answer. */
@Injectable({ providedIn: 'root' })
export class WeatherThemeService {
  readonly condition = signal<WeatherCondition>('unknown');
}
