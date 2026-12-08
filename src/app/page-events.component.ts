import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-events-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './page-events.component.html',
  styleUrl: './page-events.component.scss',
})
export class EventsComponent {
  readonly events = [
  {
    "image": "actualizacion/foto-46.jpg",
    "title": "Celebración del aniversario 2025",
    "date": "2025",
    "text": "Celebración del aniversario 2025."
  },
  {
    "image": "actualizacion/foto-104.jpg",
    "title": "Certificación de inglés",
    "date": "Archivo fotográfico",
    "text": "Certificación de inglés."
  },
  {
    "image": "actualizacion/foto-139.jpg",
    "title": "Danzas en el Día del Logro",
    "date": "Archivo fotográfico",
    "text": "Danzas en el Día del Logro."
  },
  {
    "image": "actualizacion/foto-120.jpg",
    "title": "Celebración de las familias",
    "date": "Archivo fotográfico",
    "text": "Celebración de las familias."
  },
  {
    "image": "actualizacion/foto-95.jpg",
    "title": "Juramentación del municipio escolar",
    "date": "Archivo fotográfico",
    "text": "Juramentación del municipio escolar."
  },
  {
    "image": "actualizacion/foto-124.jpg",
    "title": "Celebración de San Francisco de Asís",
    "date": "Archivo fotográfico",
    "text": "Celebración de San Francisco de Asís."
  }
];
}


