import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../Services/SeoService';

@Component({
  selector: 'app-page-not-found',
  templateUrl: './page-not-found.component.html',
  styleUrls: ['./page-not-found.component.css'],
  imports: [RouterLink],
  standalone: true
})
export class PageNotFoundComponent implements OnInit {
  private readonly seo = inject(SeoService);

  ngOnInit(): void {
    this.seo.setPageMeta(
      'Side ikke fundet',
      'Den side du leder efter findes ikke på RegnerDet.nu. Måske er den skyllet væk af regnen.',
      ''
    );
  }
}
