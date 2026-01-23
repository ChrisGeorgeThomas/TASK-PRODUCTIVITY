import { Routes } from '@angular/router';
import { TaskList } from './components/task-list/task-list';
import { TaskForm } from './components/task-form/task-form';
import { TaskDetail } from './components/task-detail/task-detail';

export const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  { path: 'tasks', component: TaskList },
  { path: 'add-task', component: TaskForm },
  { path: 'edit-task/:id', component: TaskForm },
  { path: 'task-detail/:id', component: TaskDetail },
  { path: '**', redirectTo: '/tasks' }
];
