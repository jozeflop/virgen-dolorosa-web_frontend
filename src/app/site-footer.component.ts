import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
})
export class SiteFooterComponent {
  private readonly router = inject(Router);
  readonly year = new Date().getFullYear();
  readonly isContactPage = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map(event => this.isContactUrl(event.urlAfterRedirects)),
      startWith(this.isContactUrl(this.router.url)),
    ),
    { initialValue: this.isContactUrl(this.router.url) },
  );

  private isContactUrl(url: string): boolean {
    return url.split(/[?#]/, 1)[0].replace(/\/+$/, '') === '/contacto';
  }
}
