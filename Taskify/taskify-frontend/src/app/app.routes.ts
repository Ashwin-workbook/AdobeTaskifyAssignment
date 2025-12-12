import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Pages
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { TasksList } from './pages/tasks-list/tasks-list';
import { TaskForm } from './pages/task-form/task-form';
import { AuthGuard } from './guards/auth-guard';


export const routes: Routes = [

  // Public routes
 
  { path: 'login', component: Login },
  { path: 'login', component: Login },
  { path: 'register', component: Register },

  // Protected routes
  { path: 'tasks', component: TasksList, canActivate: [AuthGuard] },
  { path: 'task', component: TaskForm, canActivate: [AuthGuard] },          // create
  { path: 'task/:id', component: TaskForm, canActivate: [AuthGuard] },      // edit
   { path: '', redirectTo: 'tasks', pathMatch: 'full' },

  // Wildcard route
  { path: '**', redirectTo: '/tasks' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }