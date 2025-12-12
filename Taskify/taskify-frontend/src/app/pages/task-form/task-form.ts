import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule,FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../../services/task';

@Component({
  selector: 'app-task-form',
  imports: [ReactiveFormsModule],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss',
})
export class TaskForm {
 form!: FormGroup; 
  isEdit = false;
  taskId!: number;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private svc: Task
  ) {
    this.form = this.fb.group({
    title: ['', Validators.required],
    description: [''],
    dueDate: [''],
    priority: ['Medium'],
    status: ['Pending']
  });

  }

  ngOnInit(): void {
    this.taskId = Number(this.route.snapshot.paramMap.get('id'));
    this.isEdit = !!this.taskId;

    if (this.isEdit) {
      this.loadTask();
    }
  }

  loadTask(): void {
    this.svc.get(this.taskId).subscribe({
      next: (t: any) => {
        this.form.patchValue({
          title: t.title,
          description: t.description,
          dueDate: t.dueDate ? t.dueDate.substring(0, 10) : '',
          priority: t.priority,
          status: t.status
        });
      },
           error: (err: unknown) => {
        const msg =
          typeof err === 'object' && err !== null && 'error' in err && typeof (err as any).error?.message === 'string'
            ? (err as any).error.message
            : 'Failed to load task.';
        alert(msg);
      }
    });
  }

  submit(): void {
    if (this.form.invalid) return;

    const data = this.form.value;

    if (this.isEdit) {
      this.svc.update(this.taskId, data).subscribe({
        next: () => {
          alert('Task updated successfully.');
          this.router.navigate(['/tasks']);
        },
         error: (err: unknown) => {
          const msg =
            typeof err === 'object' && err !== null && 'error' in err && typeof (err as any).error?.message === 'string'
              ? (err as any).error.message
              : 'Update failed.';
          alert(msg);
        }
      });
    } else {
      this.svc.create(data).subscribe({
        next: () => {
          alert('Task created successfully.');
          this.router.navigate(['/tasks']);
        },
         error: (err: unknown) => {
        const msg =
          typeof err === 'object' && err !== null && 'error' in err && typeof (err as any).error?.message === 'string'
            ? (err as any).error.message
            : 'Create failed.';
        alert(msg);
      }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/tasks']);
  }
}
