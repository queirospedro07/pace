import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';
import { map } from 'rxjs';

import { PaceDialogs } from '../dialogs/pace-dialogs';
import { Task, isOverdue, projects } from '../pace-data';

@Component({
  selector: 'app-project',
  imports: [AsyncPipe, DatePipe, FormsModule, IonicModule, RouterLink],
  templateUrl: './project.page.html',
})
export class ProjectPage {
  private readonly route = inject(ActivatedRoute);

  readonly dialogs = inject(PaceDialogs);
  readonly isOverdue = isOverdue;
  readonly project$ = this.route.paramMap.pipe(
    map(params => projects.find(project => project.id === params.get('id'))),
  );
  filter = 'all';

  visibleTasks(tasks: Task[]): Task[] {
    switch (this.filter) {
      case 'pending': return tasks.filter(task => !task.done);
      case 'overdue': return tasks.filter(isOverdue);
      case 'done': return tasks.filter(task => task.done);
      default: return tasks;
    }
  }
}
