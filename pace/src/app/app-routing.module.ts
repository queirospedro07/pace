import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: 'projetos/:id',
    loadComponent: () => import('./project/project.page').then(m => m.ProjectPage)
  },
  {
    path: 'categorias',
    loadComponent: () => import('./categories/categories.page').then(m => m.CategoriesPage)
  },
  {
    path: 'calendario',
    loadComponent: () => import('./calendar/calendar.page').then(m => m.CalendarPage)
  },
  {
    path: 'em-atraso',
    loadComponent: () => import('./overdue/overdue.page').then(m => m.OverduePage)
  },
  {
    path: 'notificacoes',
    loadComponent: () => import('./notifications/notifications.page').then(m => m.NotificationsPage)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
