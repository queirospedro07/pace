import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';
import { calendarOutline, folderOutline, listOutline } from 'ionicons/icons';

@Component({
  selector: 'app-pace-nav',
  imports: [IonicModule, RouterLink, RouterLinkActive],
  template: `
    <nav class="pace-nav" aria-label="Navegação principal">
      <a routerLink="/home" routerLinkActive="active" [class.active-section]="projectSection" ariaCurrentWhenActive="page">
        <ion-icon [icon]="folderOutline" aria-hidden="true"></ion-icon>
        Projetos
      </a>
      <a routerLink="/calendario" routerLinkActive="active" ariaCurrentWhenActive="page">
        <ion-icon [icon]="calendarOutline" aria-hidden="true"></ion-icon>
        Calendário
      </a>
      <a routerLink="/categorias" routerLinkActive="active" ariaCurrentWhenActive="page">
        <ion-icon [icon]="listOutline" aria-hidden="true"></ion-icon>
        Categorias
      </a>
    </nav>
  `,
  styleUrl: './pace-nav.component.scss',
})
export class PaceNavComponent {
  @Input() projectSection = false;

  readonly folderOutline = folderOutline;
  readonly calendarOutline = calendarOutline;
  readonly listOutline = listOutline;
}
