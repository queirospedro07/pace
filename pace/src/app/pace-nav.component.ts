import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-pace-nav',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="pace-nav" aria-label="Navegação principal">
      <a routerLink="/home" routerLinkActive="active" ariaCurrentWhenActive="page">Projetos</a>
      <a routerLink="/calendario" routerLinkActive="active" ariaCurrentWhenActive="page">Calendário</a>
      <a routerLink="/categorias" routerLinkActive="active" ariaCurrentWhenActive="page">Categorias</a>
    </nav>
  `,
})
export class PaceNavComponent {}
