import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Task } from '../../services/task';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';   
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-tasks-list',
  imports: [CommonModule, FormsModule],
  templateUrl: './tasks-list.html',
   styleUrls: ['./tasks-list.scss']
})
export class TasksList {
  tasks: any[] = [];
  statusFilter: string = '';
  priorityFilter: string = '';
  base = 'https://localhost:7091/api/Tasks';

  constructor(
    private svc: Task,
    private router: Router,
    private http: HttpClient
  ) {
     
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.svc.list(
      this.statusFilter || null,
      this.priorityFilter || null
    ).subscribe({
      next: (res: any[]) => {
        this.tasks = res;
      },
      error: (err: unknown) => {
        console.error(err);
        const msg =
          typeof err === 'object' && err !== null && 'error' in err && typeof (err as any).error?.message === 'string'
            ? (err as any).error.message
            : 'Failed to load tasks';
        alert(msg);
      }
    });
  }

  createNew(): void {
    this.router.navigate(['/task']);
  }

  edit(id: number): void {
    this.router.navigate(['/task', id]);
  }

  delete(id: number): void {
    if (!confirm('Are you sure you want to delete this task?')) return;

    this.svc.delete(id).subscribe({
      next: () => this.load(),
      // error: (err) => alert(err?.error?.message || "Delete failed")
      error: (err: unknown) => {
        const msg =
          typeof err === 'object' && err !== null && 'error' in err && typeof (err as any).error?.message === 'string'
            ? (err as any).error.message
            : 'Delete failed';
        alert(msg);
      }
    });
  }
}
