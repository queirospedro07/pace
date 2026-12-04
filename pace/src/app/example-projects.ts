export interface ExampleProject {
  id: string;
  name: string;
  category: string;
  tasks: { title: string; done: boolean }[];
}

export const projects: ExampleProject[] = [
  {
    id: 'projeto-pmeu',
    name: 'Projeto PMeU',
    category: 'Escola',
    tasks: [
      { title: 'Desenhar o primeiro ecrã', done: true },
      { title: 'Definir os campos de uma tarefa', done: false },
    ],
  },
  {
    id: 'relatorio-mensal',
    name: 'Relatório mensal',
    category: 'Trabalho',
    tasks: [
      { title: 'Reunir os dados do mês', done: false },
      { title: 'Escrever o resumo', done: false },
    ],
  },
];
