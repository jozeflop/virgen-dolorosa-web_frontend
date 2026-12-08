import { ChangeDetectorRef, Component, HostListener, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-home.component.html',
  styleUrl: './page-home.component.scss',
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly changeDetector = inject(ChangeDetectorRef);
  slide = 0;
  levelsOpen = false;

  closeLevels(trigger: HTMLButtonElement) {
    this.levelsOpen = false;
    trigger.focus();
  }

  leaveLevels(event: FocusEvent) {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) this.levelsOpen = false;
  }

  @HostListener('document:click', ['$event'])
  closeLevelsOutside(event: MouseEvent) {
    if (!(event.target instanceof Element) || !event.target.closest('.hero-level-picker')) this.levelsOpen = false;
  }

  readonly programs = [{"title":"Horticultura general","description":"Cultivo de hortalizas y cuidado de las condiciones que favorecen su crecimiento."},{"title":"Viveros","description":"Propagación y cuidado de plantas durante sus primeras etapas de desarrollo."},{"title":"Avicultura","description":"Crianza de aves y nociones de alimentación, cuidado y manejo."},{"title":"Piscicultura","description":"Crianza de peces y cuidado de su entorno acuático."},{"title":"Hidroponía","description":"Cultivo de plantas sin suelo mediante agua y soluciones nutritivas."},{"title":"Master in Graphics Design","description":"Diseño gráfico y comunicación visual mediante composición, color y tipografía."},{"title":"Diseño web con HTML5 y CSS3","description":"Estructura y presentación de páginas web mediante HTML5 y CSS3."},{"title":"Fundamentos de programación en PHP","description":"Conceptos básicos de programación y lógica utilizando PHP."},{"title":"Desarrollo de aplicaciones web con PHP","description":"Desarrollo de funcionalidades para aplicaciones web mediante PHP."},{"title":"Gestión empresarial","description":"Conceptos de organización, planificación y administración de una empresa."}];
  expandedProgramIndex: number | null = null;

  toggleProgram(index: number) {
    this.expandedProgramIndex = this.expandedProgramIndex === index ? null : index;
  }

  paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  focusing = false;
  nextSlide(direction: number) { this.levelsOpen = false; this.slide = (this.slide + direction + this.slides.length) % this.slides.length; }
  readonly slides = [
    { image: 'actualizacion/foto-27.jpg', label: 'APRENDER · COMPARTIR · CRECER', title: 'Grandes aprendizajes.', accent: 'Una misma familia.', text: 'Educación con fe, valores y propósito. Acompañamos a nuestros estudiantes a descubrir todo lo que pueden llegar a ser.', caption: 'Estudiantes de primaria trabajando en el aula' },
    { image: 'actualizacion/foto-101.jpg', label: 'TALENTO QUE NOS INSPIRA', title: 'Cada esfuerzo cuenta.', accent: 'Cada logro nos une.', text: 'Celebramos el aprendizaje y la dedicación de nuestra comunidad. Una formación integral para crecer con confianza.', caption: 'Entrega de certificados de inglés' },
    { image: 'actualizacion/foto-34.jpg', label: 'JUNTOS, DESDE EL PRIMER PASO', title: 'El futuro comienza', accent: 'con una buena base.', text: 'Un entorno cercano donde la curiosidad, la convivencia y los valores acompañan cada etapa de la vida escolar.', caption: 'Creatividad en el aula' },
  ];
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.timer = setInterval(() => { if (!this.paused && !this.levelsOpen && !this.focusing && !document.hidden) { this.nextSlide(1); this.changeDetector.markForCheck(); } }, 6500);
  }

  ngOnDestroy() {
    if (this.timer) clearInterval(this.timer);
  }
}


