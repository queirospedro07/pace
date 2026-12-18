import { Injectable, inject } from '@angular/core';
import { ModalController } from '@ionic/angular/lazy';

import type { Category, Project, Task } from '../pace-data';

export type PaceDialog =
  | { kind: 'task'; project?: Project; task?: Task }
  | { kind: 'project'; project?: Project; category?: string }
  | { kind: 'category'; category?: Category }
  | { kind: 'move'; project: Project; task: Task }
  | { kind: 'date'; project: Project; task: Task }
  | { kind: 'confirm'; title: string; name: string }
  | { kind: 'image' }
  | { kind: 'reschedule' };

export const dialogTitles = {
  move: 'Mover para outro projeto',
  date: 'Alterar data da tarefa',
  image: 'Adicionar imagem',
  reschedule: 'Reagendar tarefas em atraso',
};

export function dialogTitle(dialog: PaceDialog): string {
  switch (dialog.kind) {
    case 'task': return dialog.task ? 'Editar tarefa' : 'Nova tarefa';
    case 'project': return dialog.project ? 'Editar projeto' : 'Novo projeto';
    case 'category': return dialog.category ? 'Editar categoria' : 'Nova categoria';
    case 'confirm': return dialog.title;
    default: return dialogTitles[dialog.kind];
  }
}

@Injectable({ providedIn: 'root' })
export class PaceDialogs {
  private readonly modal = inject(ModalController);

  async open(dialog: PaceDialog): Promise<void> {
    const { PaceDialogComponent } = await import('./pace-dialog.component');
    const sheet = dialog.kind === 'category' || dialog.kind === 'date' || dialog.kind === 'move'
      || dialog.kind === 'image' || dialog.kind === 'reschedule';
    const overlay = await this.modal.create({
      component: PaceDialogComponent,
      componentProps: { dialog },
      cssClass: ['pace-modal', 'pace-' + dialog.kind, ...(sheet ? ['pace-sheet'] : [])],
      ...(sheet ? { breakpoints: [0, 1], initialBreakpoint: 1 } : {}),
      htmlAttributes: { 'aria-label': dialogTitle(dialog) },
    });
    await overlay.present();
  }
}
