import { Component } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule,FormGroup } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router,RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
   imports: [ReactiveFormsModule, RouterLink,CommonModule],
  templateUrl: './register.html',
   styleUrls: ['./register.scss'],
})
export class Register {
   form!: FormGroup;
 
  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {
    this.form = this.fb.group({
    userName: ['', Validators.required],
    password: ['', Validators.required],
    confirmPassword: ['', Validators.required]
  });

  }

  get passwordsDoNotMatch(): boolean {
    return (
      this.form.get('password')?.value !== this.form.get('confirmPassword')?.value
    );
  }

  submit() {
    if (this.form.invalid || this.passwordsDoNotMatch) return;

    
    const userName = this.form.get('userName')?.value ?? '';
    const password = this.form.get('password')?.value ?? '';

    this.auth.register({ userName, password }).subscribe({
      next: () => {
        alert('Registration successful! Please login.');
        this.router.navigate(['/login']);
      },
       error: (err: unknown) => {
      const msg =
        typeof err === 'object' && err !== null && 'error' in err && typeof (err as any).error?.message === 'string'
          ? (err as any).error.message
          : 'Registration failed.';
      alert(msg);
    }
    });
  }
}
