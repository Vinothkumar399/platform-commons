import { Injectable, signal, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, map } from 'rxjs';
import { User } from '../models/user.model';
import { MOCK_USERS } from '../data/mock-users';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private router = inject(Router);

  private _currentUser = signal<User | null>(null);

  currentUser = this._currentUser.asReadonly();
  role         = computed(() => this._currentUser()?.role ?? null);
  isAuthenticated = computed(() => !!this._currentUser());

  constructor() {
    this.rehydrateSession();
  }

  login(email: string, password: string): Observable<User | null> {
    return of(null).pipe(
      delay(600),
      map(() => {
        const hash = btoa(password);
        const user = MOCK_USERS.find(
          u => u.email === email && u.passwordHash === hash
        ) ?? null;

        if (user) {
          this._currentUser.set(user);
          const token = btoa(JSON.stringify({ id: user.id, role: user.role }));
          sessionStorage.setItem('session_token', token);
        }

        return user;
      })
    );
  }

  logout(): void {
    this._currentUser.set(null);
    sessionStorage.removeItem('session_token');
    this.router.navigate(['/login']);
  }

  private rehydrateSession(): void {
    const token = sessionStorage.getItem('session_token');
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token));
      const user = MOCK_USERS.find(u => u.id === payload.id) ?? null;
      this._currentUser.set(user);
    } catch {
      sessionStorage.removeItem('session_token');
    }
  }
}