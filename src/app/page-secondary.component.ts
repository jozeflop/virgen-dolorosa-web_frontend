import { Component } from '@angular/core';

@Component({
  selector: 'app-secondary-page',
  standalone: true,
  templateUrl: './page-secondary.component.html',
  styleUrl: './page-secondary.component.scss',
})
export class SecondaryComponent {
  readonly areas = ['AIP', 'Educación para el trabajo', 'Ciencia y tecnología', 'Educación religiosa', 'Educación física', 'Ciencias sociales', 'Arte y cultura', 'Inglés', 'Comunicación', 'Matemática'];
}


