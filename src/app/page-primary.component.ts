import { Component } from '@angular/core';

@Component({
  selector: 'app-primary-page',
  standalone: true,
  templateUrl: './page-primary.component.html',
  styleUrl: './page-primary.component.scss',
})
export class PrimaryComponent {
  readonly activities = ['Día de la Niña María', 'San Francisco de Asís', 'Recreo Mariano', 'Día de Logro', 'FENCYT', 'Festival de talentos'];
  readonly pedagogical = ['Premio al esfuerzo', 'Recreos franciscanos', 'Festival de valores', 'Acogimiento estudiantil', 'Adopto un niño para la mejora de los aprendizajes', 'Semillitas germinando'];
  readonly productive = ['Jardinería (1.er grado)', 'Plantas medicinales (3.er grado)', 'Horticultura (6.º grado)', 'Orquideario (2.º grado)', 'Lombricultura (4.º grado)', 'Proyecto de cacao (5.º grado)'];
}


