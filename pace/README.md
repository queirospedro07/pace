# Pace

Aplicação móvel para organizar projetos e tarefas, desenvolvida em Ionic e Angular para a unidade curricular de Programação Móvel e Ubíqua (CTeSP TPSI, ESTG/IPVC).

## Estado do projeto

Nesta fase estão montados os ecrãs de projetos, detalhe do projeto, categorias, calendário, tarefas em atraso e notificações. Os dados de exemplo estão em `src/app/pace-data.ts` e as datas são calculadas ao abrir a aplicação. Os formulários já abrem, mas ainda não guardam dados.

A base dos modais está em `src/app/dialogs`. Para cada tipo de registo, criar e editar usam o mesmo formulário.

A pesquisa de categorias, os anéis de progresso, a pré-visualização de projetos, os atalhos do formulário de data e a escolha da antecedência dos lembretes ficam para uma fase posterior.

Para abrir a aplicação, executa `npm ci` e depois `npm start` nesta pasta.

## Funcionalidades previstas

- Gestão de **categorias** de projetos (adicionar, editar, eliminar)
- Gestão de **projetos** (nome e categoria); ao eliminar um projeto, as tarefas associadas também são eliminadas
- Visualização de projetos **filtrada por categoria**
- Identificação de **tarefas em atraso**
- Gestão de **tarefas**: título, descrição, data limite e imagem; editar, eliminar, ordenar e mover entre projetos
- **Calendário** com as datas limite; ao selecionar uma tarefa é possível ver e editar os seus dados
- Notificações de proximidade da data limite *(opcional)*

## Requisitos técnicos

- Angular Router (`Router`, `ActivatedRoute`) e passagem de parâmetros entre páginas
- Angular **service** dedicado ao CRUD de tarefas
- Ionic Storage para guardar a informação
- Dados iniciais a partir de ficheiros JSON
- Capacitor (ex.: bloquear a orientação landscape)
- CSS Custom Properties, formatações globais e cores globais
- Componentes reutilizáveis, ícones da framework e código comentado

**Opcionais (valorizam):** dispositivo físico, base de dados/serviço externo, strings isoladas em services/JSON, APIs externas, ícone e splash screen próprios, fontes importadas, Reactive Forms.

## Identidade visual

### Paleta de cores

| Cor | Hex | Uso |
|---|---|---|
| Fundo claro | `#F0FDFF` | Fundo das páginas |
| Escuro | `#1B1F23` | Texto e cabeçalhos |
| Azul claro | `#38BDF8` | Destaques e botões |
| Azul | `#0EA5E9` | Progresso e ações |

Cor de alerta usada nos mockups para tarefas em atraso: `#9F1239` (fundo `#FFE4E6`).
