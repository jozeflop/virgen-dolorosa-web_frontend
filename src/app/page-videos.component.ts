import { Component } from '@angular/core';

@Component({
  selector: 'app-videos-page',
  standalone: true,
  templateUrl: './page-videos.component.html',
  styleUrl: './page-videos.component.scss',
})
export class VideosComponent {
  readonly videos = [
  {
    "src": "/videos/MAH04621.MP4",
    "title": "Celebración de San Francisco de Asís",
    "caption": "Un registro de la jornada dedicada a San Francisco de Asís.",
    "poster": "/images/actualizacion/foto-124.jpg"
  },
  {
    "src": "/videos/MAH06929.MP4",
    "title": "Día del Logro II",
    "caption": "Proyectos y aprendizajes presentados por nuestros estudiantes.",
    "poster": "/images/actualizacion/foto-134.jpg"
  },
  {
    "src": "/videos/MAH07141.MP4",
    "title": "Villancicos de nuestra comunidad",
    "caption": "Voces estudiantiles que comparten la música de la Navidad.",
    "poster": "/images/actualizacion/foto-179.jpg"
  },
  {
    "src": "/videos/MAH07061.MP4",
    "title": "Encuentro de villancicos",
    "caption": "Una presentación musical para celebrar juntos las fiestas.",
    "poster": "/images/actualizacion/foto-192.jpg"
  },
  {
    "src": "/videos/MAH04781.MP4",
    "title": "Visita de Miss Perú",
    "caption": "Un encuentro especial entre la invitada y nuestra comunidad educativa.",
    "poster": "/images/actualizacion/foto-197.jpg"
  }
];
}


