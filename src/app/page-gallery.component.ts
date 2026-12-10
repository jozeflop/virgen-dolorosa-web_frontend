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
    "caption": "Los estudiantes comparten los aprendizajes y proyectos desarrollados en clase."
  },
  {
    "image": "actualizacion/foto-46.jpg",
    "title": "Celebración del aniversario 2025",
    "category": "Comunidad",
    "caption": "La comunidad educativa se reúne para celebrar un nuevo año de historia."
  },
  {
    "image": "actualizacion/foto-89.jpg",
    "title": "Municipio escolar",
    "category": "Comunidad",
    "caption": "Estudiantes participan en la representación y organización de la vida escolar."
  },
  {
    "image": "actualizacion/foto-104.jpg",
    "title": "Certificación de inglés",
    "category": "Reconocimientos",
    "caption": "Un reconocimiento a los avances en el aprendizaje del idioma inglés."
  },
  {
    "image": "actualizacion/foto-110.jpg",
    "title": "Representación de la Pasión de Cristo",
    "category": "Comunidad",
    "caption": "Una puesta en escena que reúne arte, fe y tradición."
  },
  {
    "image": "actualizacion/foto-116.jpg",
    "title": "Día de la Familia",
    "category": "Comunidad",
    "caption": "Familias y estudiantes comparten una jornada de encuentro."
  },
  {
    "image": "actualizacion/foto-124.jpg",
    "title": "Celebración de San Francisco de Asís",
    "category": "Comunidad",
    "caption": "Una actividad comunitaria inspirada en el carisma franciscano."
  },
  {
    "image": "actualizacion/foto-139.jpg",
    "title": "Danzas en el Día del Logro",
    "category": "Aprendizaje",
    "caption": "Expresión artística que acompaña la presentación de los aprendizajes."
  },
  {
    "image": "actualizacion/foto-146.jpg",
    "title": "Celebración del Domingo de Ramos",
    "category": "Comunidad",
    "caption": "La comunidad acompaña la celebración con ramos y recogimiento."
  },
  {
    "image": "actualizacion/foto-160.jpg",
    "title": "Reconocimiento al esfuerzo estudiantil",
    "category": "Reconocimientos",
    "caption": "Un espacio para valorar la constancia y el compromiso de los estudiantes."
  },
  {
    "image": "actualizacion/foto-167.jpg",
    "title": "Encuentro del equipo educativo",
    "category": "Comunidad",
    "caption": "Docentes y colaboradores se reúnen para compartir su trabajo educativo."
  },
  {
    "image": "actualizacion/foto-174.jpg",
    "title": "Jornada de solidaridad",
    "category": "Comunidad",
    "caption": "La comunidad escolar participa en una actividad de servicio y apoyo."
  },
  {
    "image": "actualizacion/foto-179.jpg",
    "title": "Presentación de villancicos",
    "category": "Comunidad",
    "caption": "Una presentación musical para compartir el espíritu navideño."
  },
  {
    "image": "actualizacion/foto-192.jpg",
    "title": "Cantos navideños de los estudiantes",
    "category": "Comunidad",
    "caption": "Las voces de los estudiantes llenan de música la celebración."
  },
  {
    "image": "actualizacion/foto-197.jpg",
    "title": "Visita de Miss Perú",
    "category": "Comunidad",
    "caption": "Una visita especial que acerca a la comunidad a una invitada destacada."
  },
  {
    "image": "actualizacion/foto-200.jpg",
    "title": "Encuentro de la comunidad con Miss Perú",
    "category": "Comunidad",
    "caption": "Estudiantes y familias comparten un momento con la invitada."
  },
  {
    "image": "actualizacion/foto-120.jpg",
    "title": "Celebración de las familias",
    "category": "Comunidad",
    "caption": "Una jornada para fortalecer los lazos entre las familias y el colegio."
  },
  {
    "image": "actualizacion/foto-95.jpg",
    "title": "Juramentación del municipio escolar",
    "category": "Comunidad",
    "caption": "Los representantes estudiantiles asumen su compromiso con la comunidad."
  },
  {
    "image": "actualizacion/foto-141.jpg",
    "title": "Exposición de proyectos escolares",
    "category": "Aprendizaje",
    "caption": "Propuestas creadas por los estudiantes durante su proceso de aprendizaje."
  },
  {
    "image": "actualizacion/foto-85.jpg",
    "title": "Integrantes de la escolta",
    "category": "Comunidad",
    "caption": "Estudiantes que representan al colegio en sus actividades cívicas."
  },
  {
    "image": "actualizacion/foto-176.jpg",
    "title": "Compartiendo en una jornada de solidaridad",
    "category": "Comunidad",
    "caption": "Un gesto de colaboración que refleja el valor de servir a los demás."
  },
  {
    "image": "actualizacion/foto-131.jpg",
    "title": "Proyectos de tecnología en el Día del Logro",
    "category": "Aprendizaje",
    "caption": "Los estudiantes presentan ideas y trabajos vinculados con la tecnología."
  },
  {
    "image": "actualizacion/foto-77.jpg",
    "title": "Danzas por el aniversario del colegio",
    "category": "Comunidad",
    "caption": "La comunidad celebra el aniversario a través de la danza."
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


