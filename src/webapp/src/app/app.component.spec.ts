import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { WeatherThemeService } from './Services/WeatherTheme.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should only show the Mission link in the header', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('header nav a')
    ).map(a => a.textContent?.trim());
    expect(links).toEqual(['Mission']);
  });

  it('should reflect the weather condition on the shell', () => {
    const fixture = TestBed.createComponent(AppComponent);
    TestBed.inject(WeatherThemeService).condition.set('rain');
    fixture.detectChanges();
    const shell = (fixture.nativeElement as HTMLElement).querySelector('.shell');
    expect(shell?.getAttribute('data-weather')).toBe('rain');
  });
});
