import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LoginComponent {
  private fb      = inject(FormBuilder);
  private auth    = inject(AuthService);
  private router  = inject(Router);

  isLoading = signal(false);
  errorMsg  = signal('');

  form = this.fb.group({
    email:    ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMsg.set('');

    const { email, password } = this.form.value;

    this.auth.login(email!, password!).subscribe({
      next: (user) => {
        this.isLoading.set(false);
        if (user) {
          this.router.navigate([user.role === 'admin' ? '/admin' : '/shop']);
        } else {
          this.errorMsg.set('Invalid email or password.');
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.errorMsg.set('Something went wrong. Please try again.');
      }
    });
  }

  get email()    { return this.form.get('email');    }
  get password() { return this.form.get('password'); }
}