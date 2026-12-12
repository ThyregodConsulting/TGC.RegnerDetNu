import { Component, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SkyComponent } from './sky/sky.component';
import { WeatherThemeService } from './Services/WeatherTheme.service';

interface NavItem {
  label: string;
  path: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [RouterOutlet, RouterLink, RouterLinkActive, SkyComponent],
  standalone: true
})
export class AppComponent implements OnInit {
  private readonly router = inject(Router);
  protected readonly theme = inject(WeatherThemeService);

  title = 'RegnerDet.nu';
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);

  /** Add future pages here; the header adapts automatically. */
  protected readonly navItems: NavItem[] = [
    { label: 'Mission', path: '/mission' }
  ];

  protected toggleMenu(): void {
    this.menuOpen.update(open => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  ngOnInit(): void {
    this.router.events.subscribe(evt => {
      if (evt instanceof NavigationEnd) {
        window.scrollTo(0, 0);
      }
    });
  }
}
