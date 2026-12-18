import { Component, inject } from '@angular/core';
import { PaceDialogs } from '../dialogs/pace-dialogs';
import { categories, categoryIcon, lateCount, projects, scheduledTasks, today, todayKey } from '../pace-data';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  readonly dialogs = inject(PaceDialogs);
  readonly categories = categories;
  readonly dateLabel = new Intl.DateTimeFormat('pt-PT', { weekday: 'long', day: 'numeric', month: 'long' }).format(today);
  readonly categoryIcon = categoryIcon;
  readonly lateCount = lateCount;
  category = '';
  showActions = false;

  get visibleProjects() {
    return this.category ? projects.filter(project => project.category === this.category) : projects;
  }

  private get visibleTasks() {
    return scheduledTasks.filter(({ project }) => !this.category || project.category === this.category).map(({ task }) => task);
  }

  get overdueCount(): number { return lateCount(this.visibleTasks); }
  get doneCount(): number { return this.visibleTasks.filter(task => task.done).length; }
  get pendingCount(): number { return this.visibleTasks.length - this.doneCount; }
  get todayTitle(): string {
    const count = this.visibleTasks.filter(task => !task.done && task.date === todayKey).length;
    if (!count) return 'Sem tarefas para hoje';
    return count === 1 ? 'Tens 1 tarefa para hoje' : 'Tens ' + count + ' tarefas para hoje';
  }

  openProject(): void {
    this.showActions = false;
    void this.dialogs.open({ kind: 'project', category: this.category || undefined });
  }

  openTask(): void {
    this.showActions = false;
    void this.dialogs.open({ kind: 'task' });
  }
}
