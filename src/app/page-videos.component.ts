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
    "poster": "/images/actualizacion/foto-124.jpg"
  },
  {
    "src": "/videos/MAH06929.MP4",
    "title": "Día del Logro II",
    "poster": "/images/actualizacion/foto-134.jpg"
  },
  {
    "src": "/videos/MAH07141.MP4",
    "title": "Villancicos de nuestra comunidad",
    "poster": "/images/actualizacion/foto-179.jpg"
  },
  {
    "src": "/videos/MAH07061.MP4",
    "title": "Encuentro de villancicos",
    "poster": "/images/actualizacion/foto-192.jpg"
  },
  {
    "src": "/videos/MAH04781.MP4",
    "title": "Visita de Miss Perú",
    "poster": "/images/actualizacion/foto-197.jpg"
  }
];
}


