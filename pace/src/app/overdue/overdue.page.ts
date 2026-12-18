import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonicModule } from '@ionic/angular/lazy';

import { PaceDialogs } from '../dialogs/pace-dialogs';
import { PaceNavComponent } from '../pace-nav.component';
import { isOverdue, scheduledTasks } from '../pace-data';

@Component({
  selector: 'app-overdue',
  imports: [DatePipe, IonicModule, RouterLink, PaceNavComponent],
  templateUrl: './overdue.page.html',
})
export class OverduePage {
  readonly dialogs = inject(PaceDialogs);
  private readonly overdue = scheduledTasks.filter(({ task }) => isOverdue(task));
  order = 'date';

  get tasks() {
    return [...this.overdue].sort((a, b) => this.order === 'project'
      ? a.project.name.localeCompare(b.project.name, 'pt-PT')
      : a.task.date.localeCompare(b.task.date));
  }
}
