import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { PaceDialogs } from '../dialogs/pace-dialogs';
import { categories, projects } from '../pace-data';
import { PaceNavComponent } from '../pace-nav.component';

@Component({
  selector: 'app-categories',
  imports: [IonicModule, RouterLink, PaceNavComponent],
  templateUrl: './categories.page.html',
})
export class CategoriesPage {
  readonly dialogs = inject(PaceDialogs);
  readonly groups = categories.map(category => ({
    category,
    projects: projects.filter(project => project.category === category.name),
  }));
}
