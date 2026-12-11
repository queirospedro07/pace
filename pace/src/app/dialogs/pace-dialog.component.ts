import { Component, Input, inject } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular/lazy';

import { categories, projects } from '../pace-data';
import { PaceDialog, PaceDialogs, dialogTitle } from './pace-dialogs';

@Component({
  selector: 'app-pace-dialog',
  imports: [IonicModule],
  templateUrl: './pace-dialog.component.html',
  styleUrl: './pace-dialog.component.scss',
})
export class PaceDialogComponent {
  @Input({ required: true }) dialog!: PaceDialog;

  private readonly modal = inject(ModalController);
  readonly dialogs = inject(PaceDialogs);
  readonly dialogTitle = dialogTitle;
  readonly projects = projects;
  readonly categories = categories;
  readonly priorities = ['Baixa', 'Média', 'Alta'];
  readonly icons = ['Livro', 'Pasta', 'Casa'];
  readonly rescheduleOptions = ['Hoje', 'Amanhã', 'Próxima semana'];

  close(role = 'cancel'): void {
    void this.modal.dismiss(undefined, role);
  }
}
