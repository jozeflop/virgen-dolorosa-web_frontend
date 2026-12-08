import { Component, ElementRef, HostListener, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

type Dropdown = 'nosotros' | 'niveles' | 'galerias' | null;

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
})
export class SiteHeaderComponent {
  private readonly element: ElementRef<HTMLElement> = inject(ElementRef);
  menuOpen = false;
  openDropdown: Dropdown = null;

  constructor() {
    inject(Router).events.pipe(takeUntilDestroyed()).subscribe(event => {
      if (event instanceof NavigationEnd) this.closeAll();
    });
  }
  toggleDropdown(dropdown: Exclude<Dropdown, null>) {
    this.openDropdown = this.openDropdown === dropdown ? null : dropdown;
  }
  openOnHover(dropdown: Exclude<Dropdown, null>) {
    if (window.matchMedia('(hover:hover) and (min-width:1101px)').matches) this.openDropdown = dropdown;
  }
  closeOnLeave() {
    if (window.matchMedia('(hover:hover) and (min-width:1101px)').matches) this.openDropdown = null;
  }
  closeAll() { this.menuOpen = false; this.openDropdown = null; }
  toggleMenu() { this.menuOpen = !this.menuOpen; this.openDropdown = null; }
  leaveGroup(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node)) this.openDropdown = null;
  }
  @HostListener('document:click', ['$event'])
  outsideClick(event: MouseEvent) {
    if (!this.element.nativeElement.contains(event.target as Node)) this.closeAll();
  }
  @HostListener('document:keydown.escape')
  escape() {
    const button = this.element.nativeElement.querySelector<HTMLButtonElement>('.nav-dropdown.open > button');
    if (button) { this.openDropdown = null; button.focus(); }
    else if (this.menuOpen) { this.closeAll(); this.element.nativeElement.querySelector<HTMLButtonElement>('.menu-toggle')?.focus(); }
  }
}

