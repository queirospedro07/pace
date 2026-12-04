import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { projects } from '../example-projects';

@Component({
  selector: 'app-categories',
  imports: [IonicModule, RouterLink],
  templateUrl: './categories.page.html',
})
export class CategoriesPage {
  readonly categories = Array.from(new Set(projects.map(project => project.category)), name => ({
    name,
    projects: projects.filter(project => project.category === name),
  }));
}
