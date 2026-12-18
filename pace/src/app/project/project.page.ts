import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';
import { map } from 'rxjs';

import { PaceDialogs } from '../dialogs/pace-dialogs';
import { PaceNavComponent } from '../pace-nav.component';
import { Task, categoryIcon, isOverdue, projects } from '../pace-data';

@Component({
  selector: 'app-project',
  imports: [AsyncPipe, DatePipe, IonicModule, RouterLink, PaceNavComponent],
  templateUrl: './project.page.html',
})
export class ProjectPage {
  private readonly route = inject(ActivatedRoute);

  readonly dialogs = inject(PaceDialogs);
  readonly categoryIcon = categoryIcon;
  readonly filters = [
    { value: 'all', label: 'Todas' },
    { value: 'pending', label: 'Pendentes' },
    { value: 'overdue', label: 'Em atraso' },
    { value: 'done', label: 'Feitas' },
  ];
  readonly project$ = this.route.paramMap.pipe(
    map(params => projects.find(project => project.id === params.get('id'))),
  );
  filter = 'all';

  private visibleTasks(tasks: Task[]): Task[] {
    switch (this.filter) {
      case 'pending': return tasks.filter(task => !task.done);
      case 'overdue': return tasks.filter(isOverdue);
      case 'done': return tasks.filter(task => task.done);
      default: return tasks;
    }
  }

  taskGroups(tasks: Task[]) {
    const visible = this.visibleTasks(tasks);
    return [
      { title: 'Em atraso', overdue: true, tasks: visible.filter(isOverdue) },
      { title: 'A fazer', overdue: false, tasks: visible.filter(task => !task.done && !isOverdue(task)) },
      { title: 'Concluídas', overdue: false, tasks: visible.filter(task => task.done) },
    ].filter(group => group.tasks.length);
  }
}
