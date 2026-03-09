import { Routes } from '@angular/router';
import { TaskList } from './components/task-list/task-list';
import { TaskForm } from './components/task-form/task-form';
import { TaskDetail } from './components/task-detail/task-detail';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  {
    path: '',
    canActivateChild: [AuthGuard],
    children: [
      { path: 'tasks', component: TaskList },
      { path: 'add-task', component: TaskForm },
      { path: 'edit-task/:id', component: TaskForm },
      { path: 'task-detail/:id', component: TaskDetail },
    ]
  },
  { path: '**', redirectTo: '/tasks' }
];
