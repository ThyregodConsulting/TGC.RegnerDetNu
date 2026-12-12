import { Component, OnDestroy, OnInit, NgZone, inject, signal } from '@angular/core';
import { SeoService } from '../Services/SeoService';
import { WeatherApiService } from '../Services/WeatherApi.service';
import { WeatherThemeService } from '../Services/WeatherTheme.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  imports: [],
  standalone: true
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly seo = inject(SeoService);
  private readonly ngZone = inject(NgZone);
  private readonly weatherApi = inject(WeatherApiService);
  private readonly theme = inject(WeatherThemeService);

  protected readonly isItRainingText = signal('');
  protected readonly weatherType = signal('');
  protected readonly estimatedArea = signal('');
  protected readonly headline = signal('Regner det nu?');
  protected readonly loading = signal(false);
  protected readonly showEstimatedArea = signal(false);

  private readonly lat = signal(0);
  private readonly lng = signal(0);
  private readonly geoLocationAvailable = signal(false);

  ngOnInit(): void {
    this.seo.setPageMeta(
      'Regner det nu? Tjek vejret i realtid',
      'RegnerDet.nu svarer på det vigtigste spørgsmål: Regner det nu? Få real-time vejropdatering baseret på præcis din placering – hurtigt og nemt.',
      '/'
    );
    this.getLocation();
  }

  ngOnDestroy(): void {
    this.theme.condition.set('unknown');
  }

  protected getCurrentRainingSituation(): void {
    if (!this.geoLocationAvailable()) {
      this.estimatedArea.set('Ingen anelse.');
      this.showEstimatedArea.set(true);
    } else {
      this.fetchCurrentWeather(this.lat(), this.lng());
    }
  }

  private fetchCurrentWeather(latitude: number, longitude: number): void {
    this.loading.set(true);
    this.weatherApi.getCurrentWeather(latitude, longitude).then(response => {
      this.loading.set(false);
      this.estimatedArea.set(response?.area ?? 'Ingen anelse.');
      this.showEstimatedArea.set(true);

      if (response?.doesItRain) {
        this.isItRainingText.set(`Jep, kammerat. Internettet siger ${response.weatherDescription}`);
        this.weatherType.set('rain');
        this.headline.set('Ja! Tag regntøjet på');
        this.theme.condition.set('rain');
      } else {
        this.isItRainingText.set(`Nope! Du kan bare gå ud. Umiddelbart er det ${response?.weatherDescription}...`);
        this.weatherType.set('not rain');
        this.headline.set('Nej! Regntøjet kan blive hjemme');
        this.theme.condition.set('dry');
      }
    }).catch(() => {
      this.loading.set(false);
      this.isItRainingText.set('Vi kunne ikke hente vejret lige nu. Prøv igen om lidt.');
    });
  }

  private getLocation(): void {
    if (!navigator.geolocation) {
      this.isItRainingText.set('Din browser understøtter ikke lokation, så vi kan ikke tjekke vejret.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => this.ngZone.run(() => {
        this.lat.set(position.coords.latitude);
        this.lng.set(position.coords.longitude);
        this.geoLocationAvailable.set(true);
      }),
      (error) => this.ngZone.run(() => this.handleGeolocationError(error))
    );
  }

  private handleGeolocationError(error: GeolocationPositionError): void {
    if (error.code === error.PERMISSION_DENIED) {
      this.isItRainingText.set('Du skal give adgang til din lokalitet. Ellers kan vi ikke tjekke vejret.');
    } else if (error.code === error.POSITION_UNAVAILABLE) {
      this.isItRainingText.set('Vi kunne desværre ikke bestemme din position præcist nok til at tjekke om det regner. Beklager.');
    }
  }
}
