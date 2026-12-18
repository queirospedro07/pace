import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { PaceDialogs } from '../dialogs/pace-dialogs';
import { categories, categoryIcon, projects } from '../pace-data';
import { PaceNavComponent } from '../pace-nav.component';

@Component({
  selector: 'app-categories',
  imports: [IonicModule, RouterLink, PaceNavComponent],
  templateUrl: './categories.page.html',
})
export class CategoriesPage {
  readonly dialogs = inject(PaceDialogs);
  readonly categoryIcon = categoryIcon;
  readonly groups = categories.map(category => {
    const assigned = projects.filter(project => project.category === category.name);
    return { category, projects: assigned, taskCount: assigned.reduce((count, project) => count + project.tasks.length, 0) };
  });
}
