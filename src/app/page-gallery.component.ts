import { Component, ElementRef, HostListener, OnDestroy, ViewChild } from '@angular/core';

type Category = 'Todos' | 'Aprendizaje' | 'Comunidad' | 'Reconocimientos';
type Photo = { image: string; title: string; category: Category; caption: string };

@Component({
  selector: 'app-gallery-page',
  standalone: true,
  templateUrl: './page-gallery.component.html',
  styleUrl: './page-gallery.component.scss',
})
export class GalleryComponent implements OnDestroy {
  private trigger?: HTMLElement;
  ngOnDestroy() { document.body.style.overflow = ''; }
  photoClosed() { document.body.style.overflow = ''; this.selected = null; this.trigger?.focus(); }
  @HostListener('document:keydown', ['$event']) onKey(event: KeyboardEvent) { if (this.lightbox?.nativeElement.open && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); this.nextPhoto(event.key === 'ArrowLeft' ? -1 : 1); } }

  @ViewChild('lightbox') lightbox?: ElementRef<HTMLDialogElement>;
  category: Category = 'Todos';
  selected: Photo | null = null;
  readonly categories: Category[] = ['Todos', 'Aprendizaje', 'Comunidad', 'Reconocimientos'];
  readonly gallery: Photo[] = [
  {
    "image": "actualizacion/foto-134.jpg",
    "title": "Presentación de trabajos en el Día del Logro",
    "category": "Aprendizaje",
    "caption": "Presentación de trabajos en el Día del Logro"
  },
  {
    "image": "actualizacion/foto-46.jpg",
    "title": "Celebración del aniversario 2025",
    "category": "Comunidad",
    "caption": "Celebración del aniversario 2025"
  },
  {
    "image": "actualizacion/foto-89.jpg",
    "title": "Municipio escolar",
    "category": "Comunidad",
    "caption": "Municipio escolar"
  },
  {
    "image": "actualizacion/foto-104.jpg",
    "title": "Certificación de inglés",
    "category": "Reconocimientos",
    "caption": "Certificación de inglés"
  },
  {
    "image": "actualizacion/foto-110.jpg",
    "title": "Representación de la Pasión de Cristo",
    "category": "Comunidad",
    "caption": "Representación de la Pasión de Cristo"
  },
  {
    "image": "actualizacion/foto-116.jpg",
    "title": "Día de la Familia",
    "category": "Comunidad",
    "caption": "Día de la Familia"
  },
  {
    "image": "actualizacion/foto-124.jpg",
    "title": "Celebración de San Francisco de Asís",
    "category": "Comunidad",
    "caption": "Celebración de San Francisco de Asís"
  },
  {
    "image": "actualizacion/foto-139.jpg",
    "title": "Danzas en el Día del Logro",
    "category": "Aprendizaje",
    "caption": "Danzas en el Día del Logro"
  },
  {
    "image": "actualizacion/foto-146.jpg",
    "title": "Celebración del Domingo de Ramos",
    "category": "Comunidad",
    "caption": "Celebración del Domingo de Ramos"
  },
  {
    "image": "actualizacion/foto-160.jpg",
    "title": "Reconocimiento al esfuerzo estudiantil",
    "category": "Reconocimientos",
    "caption": "Reconocimiento al esfuerzo estudiantil"
  },
  {
    "image": "actualizacion/foto-167.jpg",
    "title": "Encuentro del equipo educativo",
    "category": "Comunidad",
    "caption": "Encuentro del equipo educativo"
  },
  {
    "image": "actualizacion/foto-174.jpg",
    "title": "Jornada de solidaridad",
    "category": "Comunidad",
    "caption": "Jornada de solidaridad"
  },
  {
    "image": "actualizacion/foto-179.jpg",
    "title": "Presentación de villancicos",
    "category": "Comunidad",
    "caption": "Presentación de villancicos"
  },
  {
    "image": "actualizacion/foto-192.jpg",
    "title": "Cantos navideños de los estudiantes",
    "category": "Comunidad",
    "caption": "Cantos navideños de los estudiantes"
  },
  {
    "image": "actualizacion/foto-197.jpg",
    "title": "Visita de Miss Perú",
    "category": "Comunidad",
    "caption": "Visita de Miss Perú"
  },
  {
    "image": "actualizacion/foto-200.jpg",
    "title": "Encuentro de la comunidad con Miss Perú",
    "category": "Comunidad",
    "caption": "Encuentro de la comunidad con Miss Perú"
  },
  {
    "image": "actualizacion/foto-120.jpg",
    "title": "Celebración de las familias",
    "category": "Comunidad",
    "caption": "Celebración de las familias"
  },
  {
    "image": "actualizacion/foto-95.jpg",
    "title": "Juramentación del municipio escolar",
    "category": "Comunidad",
    "caption": "Juramentación del municipio escolar"
  },
  {
    "image": "actualizacion/foto-141.jpg",
    "title": "Exposición de proyectos escolares",
    "category": "Aprendizaje",
    "caption": "Exposición de proyectos escolares"
  },
  {
    "image": "actualizacion/foto-85.jpg",
    "title": "Integrantes de la escolta",
    "category": "Comunidad",
    "caption": "Integrantes de la escolta"
  },
  {
    "image": "actualizacion/foto-176.jpg",
    "title": "Compartiendo en una jornada de solidaridad",
    "category": "Comunidad",
    "caption": "Compartiendo en una jornada de solidaridad"
  },
  {
    "image": "actualizacion/foto-131.jpg",
    "title": "Proyectos de tecnología en el Día del Logro",
    "category": "Aprendizaje",
    "caption": "Proyectos de tecnología en el Día del Logro"
  },
  {
    "image": "actualizacion/foto-77.jpg",
    "title": "Danzas por el aniversario del colegio",
    "category": "Comunidad",
    "caption": "Danzas por el aniversario del colegio"
  }
];

  get filteredGallery() {
    return this.category === 'Todos' ? this.gallery : this.gallery.filter(item => item.category === this.category);
  }

  openPhoto(item: Photo, event: Event) {
    this.trigger = event.currentTarget as HTMLElement;
    document.body.style.overflow = 'hidden';
    this.selected = item;
    this.lightbox?.nativeElement.showModal();
  }

  closePhoto() {
    this.lightbox?.nativeElement.close();
  }

  nextPhoto(direction: number) {
    const items = this.filteredGallery;
    this.selected = items[(items.indexOf(this.selected!) + direction + items.length) % items.length];
  }

  backdropClick(event: MouseEvent) {
    if (event.target === this.lightbox?.nativeElement) this.closePhoto();
  }
}


