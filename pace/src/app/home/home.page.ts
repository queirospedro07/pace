import { Component, inject } from '@angular/core';
import { PaceDialogs } from '../dialogs/pace-dialogs';
import { categories, isOverdue, projects, scheduledTasks } from '../pace-data';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  readonly dialogs = inject(PaceDialogs);
  readonly categories = categories;
  readonly overdueCount = scheduledTasks.filter(({ task }) => isOverdue(task)).length;
  readonly doneCount = scheduledTasks.filter(({ task }) => task.done).length;
  readonly pendingCount = scheduledTasks.length - this.doneCount;
  category = '';

  get visibleProjects() {
    return this.category ? projects.filter(project => project.category === this.category) : projects;
  }
}
