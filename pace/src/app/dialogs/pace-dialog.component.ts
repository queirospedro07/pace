import { NgTemplateOutlet } from '@angular/common';
import { Component, Input, OnInit, inject } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular/lazy';

import { categories, categoryIcon, projects } from '../pace-data';
import { PaceDialog, PaceDialogs, dialogTitle } from './pace-dialogs';

@Component({
  selector: 'app-pace-dialog',
  imports: [IonicModule, NgTemplateOutlet],
  templateUrl: './pace-dialog.component.html',
  styleUrl: './pace-dialog.component.scss',
})
export class PaceDialogComponent implements OnInit {
  @Input({ required: true }) dialog!: PaceDialog;

  private readonly modal = inject(ModalController);
  readonly dialogs = inject(PaceDialogs);
  readonly dialogTitle = dialogTitle;
  readonly projects = projects;
  readonly categories = categories;
  readonly categoryIcon = categoryIcon;
  readonly priorities = ['Baixa', 'Média', 'Alta'];
  readonly icons = [
    { label: 'Livro', src: 'svg/school-outline.svg' },
    { label: 'Pasta', src: 'svg/briefcase-outline.svg' },
    { label: 'Casa', src: 'svg/person-outline.svg' },
  ];
  readonly palette = [
    { label: 'Azul claro', value: '#38bdf8' },
    { label: 'Azul', value: '#0ea5e9' },
    { label: 'Azul suave', value: '#bae6fd' },
    { label: 'Escuro', value: '#1b1f23' },
  ];
  readonly rescheduleOptions = ['Hoje', 'Amanhã', 'Próxima semana'];
  pickedCategory = '';
  color = this.palette[0].value;
  icon = this.icons[0].label;
  priority = 'Média';
  destination = '';

  ngOnInit(): void {
    const dialog = this.dialog;
    if (dialog.kind === 'project') {
      this.pickedCategory = dialog.project?.category ?? dialog.category ?? this.categories[0]?.name ?? '';
      this.color = dialog.project?.color ?? this.color;
    }

    if (dialog.kind === 'category') {
      this.icon = dialog.category?.icon ?? this.icon;
      this.color = dialog.category?.color ?? this.color;
    }

    if (dialog.kind === 'task') {
      this.priority = dialog.task?.priority ?? this.priority;
    }

    if (dialog.kind === 'move') {
      this.destination = this.projects.find(project => project.id !== dialog.project.id)?.id ?? '';
    }
  }

  close(role = 'cancel'): void {
    void this.modal.dismiss(undefined, role);
  }
}
