import { Component, OnInit, inject } from '@angular/core';
import { SeoService } from '../Services/SeoService';

@Component({
  selector: 'app-mission',
  templateUrl: './mission.component.html',
  styleUrls: ['./mission.component.css'],
  standalone: true
})
export class MissionComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPageMeta(
      'Mission og formål',
      'RegnerDet.nu er Danmarks officielle institut for nedbørsovervågning. Læs om vores mission, formål og kerneopgaver.',
      '/mission'
    );
  }
}
