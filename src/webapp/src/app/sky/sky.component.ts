import { Component } from '@angular/core';

/** Decorative animated sky; styling reacts to the host's data-weather attribute. */
@Component({
  selector: 'app-sky',
  templateUrl: './sky.component.html',
  styleUrls: ['./sky.component.css'],
  standalone: true
})
export class SkyComponent {
  protected readonly drops = Array.from({ length: 18 }, (_, i) => i + 1);
}
