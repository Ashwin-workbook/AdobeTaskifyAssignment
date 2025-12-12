import { Component } from '@angular/core';
import { FormBuilder, Validators,ReactiveFormsModule,FormGroup } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router,RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink,CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'], 
})
export class Login {
  form!: FormGroup;
 
  constructor(
    private fb: FormBuilder,
    private auth: Auth,
    private router: Router
  ) {
     this.form = this.fb.group({
    userName: ['', Validators.required],
    password: ['', Validators.required]
  });

  }

  submit() {
    
    if (this.form.invalid) return;

    const payload = {
      userName: this.form.get('userName')?.value ?? '',
      password: this.form.get('password')?.value ?? '',
    };

    this.auth.login(payload).subscribe({
      next: () => {this.router.navigate(['/tasks'])},
      error: (err: unknown) => {
        const msg =
          typeof err === 'object' && err !== null && 'error' in err && typeof (err as any).error?.message === 'string'
            ? (err as any).error.message
            : 'Login failed';
        alert(msg);
      }
    });
  }
}
