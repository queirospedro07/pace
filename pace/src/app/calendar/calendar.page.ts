import { Component, computed, inject, signal } from '@angular/core';
import { IonicModule } from '@ionic/angular/lazy';

import { PaceDialogs } from '../dialogs/pace-dialogs';
import { dateKey, isOverdue, scheduledTasks, today, todayKey } from '../pace-data';
import { PaceNavComponent } from '../pace-nav.component';

const monthFormat = new Intl.DateTimeFormat('pt-PT', { month: 'long', year: 'numeric' });
const dayFormat = new Intl.DateTimeFormat('pt-PT', { day: 'numeric', month: 'long' });

@Component({
  selector: 'app-calendar',
  imports: [IonicModule, PaceNavComponent],
  templateUrl: './calendar.page.html',
  styleUrl: './calendar.page.scss',
})
export class CalendarPage {
  readonly dialogs = inject(PaceDialogs);
  readonly weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  readonly todayKey = todayKey;
  readonly visibleMonth = signal(new Date(today.getFullYear(), today.getMonth(), 1));
  readonly selectedDay = signal(todayKey);
  readonly monthLabel = computed(() => monthFormat.format(this.visibleMonth()));
  readonly selectedLabel = computed(() => dayFormat.format(new Date(this.selectedDay() + 'T12:00:00')));
  readonly selectedTasks = computed(() => scheduledTasks.filter(({ task }) => task.date === this.selectedDay()));
  readonly days = computed(() => {
    const first = this.visibleMonth();
    const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const offset = (first.getDay() + 6) % 7;

    return Array.from({ length: length + offset }, (_, index) => {
      const day = index - offset + 1;
      if (day < 1) return null;
      const date = new Date(first.getFullYear(), first.getMonth(), day);
      const key = dateKey(date);
      const tasks = scheduledTasks.filter(({ task }) => task.date === key);
      return { day, key, label: dayFormat.format(date), marked: tasks.length > 0, overdue: tasks.some(({ task }) => isOverdue(task)) };
    });
  });

  changeMonth(offset: number): void {
    const current = this.visibleMonth();
    const next = new Date(current.getFullYear(), current.getMonth() + offset, 1);
    this.visibleMonth.set(next);
    this.selectedDay.set(dateKey(next));
  }
}
