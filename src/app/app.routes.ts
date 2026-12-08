import { Routes } from '@angular/router';
import { HomeComponent } from './page-home.component';
import { InstitutionComponent } from './page-institution.component';
import { HistoryComponent } from './page-history.component';
import { DirectoryComponent } from './page-directory.component';
import { HymnComponent } from './page-hymn.component';
import { PrimaryComponent } from './page-primary.component';
import { SecondaryComponent } from './page-secondary.component';
import { EventsComponent } from './page-events.component';
import { GalleryComponent } from './page-gallery.component';
import { VideosComponent } from './page-videos.component';
import { ContactComponent } from './page-contact.component';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: HomeComponent, title: 'I.E. Virgen Dolorosa | Paz y Bien' },
  { path: 'nosotros', component: InstitutionComponent, title: 'Quiénes somos | Virgen Dolorosa' },
  { path: 'historia', component: HistoryComponent, title: 'Nuestra historia | Virgen Dolorosa' },
  { path: 'directorio', component: DirectoryComponent, title: 'Directorio | Virgen Dolorosa' },
  { path: 'himno', component: HymnComponent, title: 'Nuestro himno | Virgen Dolorosa' },
  { path: 'primaria', component: PrimaryComponent, title: 'Nivel primaria | Virgen Dolorosa' },
  { path: 'secundaria', component: SecondaryComponent, title: 'Nivel secundaria | Virgen Dolorosa' },
  { path: 'eventos', component: EventsComponent, title: 'Eventos | Virgen Dolorosa' },
  { path: 'galeria', component: GalleryComponent, title: 'Galería de fotos | Virgen Dolorosa' },
  { path: 'videos', component: VideosComponent, title: 'Galería de videos | Virgen Dolorosa' },
  { path: 'contacto', component: ContactComponent, title: 'Contáctenos | Virgen Dolorosa' },
  { path: 'niveles-educativos', redirectTo: 'primaria', pathMatch: 'full' },
  { path: '**', redirectTo: 'inicio' },
];


