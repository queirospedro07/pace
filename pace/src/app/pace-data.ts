export interface Category {
  name: string;
  color: string;
  icon: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  date: string;
  priority: 'Baixa' | 'Média' | 'Alta';
  done: boolean;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  color: string;
  tasks: Task[];
}

export function dateKey(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export const today = new Date();
export const todayKey = dateKey(today);

function exampleDate(offset: number): string {
  return dateKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset));
}

export const categories: Category[] = [
  { name: 'Escola', color: '#38bdf8', icon: 'Livro' },
  { name: 'Trabalho', color: '#0ea5e9', icon: 'Pasta' },
];

export const projects: Project[] = [
  {
    id: 'projeto-pmeu',
    name: 'Projeto PMeU',
    category: 'Escola',
    color: '#38bdf8',
    tasks: [
      {
        id: 'primeiro-ecra',
        title: 'Desenhar o primeiro ecrã',
        description: 'Preparar o layout inicial do Pace.',
        date: exampleDate(-2),
        priority: 'Média',
        done: true,
      },
      {
        id: 'campos-tarefa',
        title: 'Definir os campos de uma tarefa',
        description: 'Escolher os campos dos formulários.',
        date: todayKey,
        priority: 'Alta',
        done: false,
      },
    ],
  },
  {
    id: 'relatorio-mensal',
    name: 'Relatório mensal',
    category: 'Trabalho',
    color: '#0ea5e9',
    tasks: [
      {
        id: 'dados-mes',
        title: 'Reunir os dados do mês',
        description: 'Juntar os dados para o relatório.',
        date: exampleDate(-1),
        priority: 'Alta',
        done: false,
      },
      {
        id: 'resumo',
        title: 'Escrever o resumo',
        description: 'Redigir a introdução do relatório.',
        date: exampleDate(1),
        priority: 'Baixa',
        done: false,
      },
    ],
  },
];

export const scheduledTasks = projects.flatMap(project => project.tasks.map(task => ({ project, task })));

export function isOverdue(task: Task): boolean {
  return !task.done && task.date < todayKey;
}

export function lateCount(tasks: Task[]): number {
  return tasks.filter(isOverdue).length;
}

export function categoryIcon(name: string): string {
  const icon = categories.find(category => category.name === name)?.icon;
  if (icon === 'Livro') return 'svg/school-outline.svg';
  if (icon === 'Pasta') return 'svg/briefcase-outline.svg';
  return 'svg/person-outline.svg';
}
