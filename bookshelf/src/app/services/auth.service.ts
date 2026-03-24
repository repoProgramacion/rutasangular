import { Injectable, computed, signal } from '@angular/core';
import { AppUser } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private currentUserSignal = signal<AppUser | null>(null);

  readonly currentUser = this.currentUserSignal.asReadonly();
  isAuthenticated = computed(() => this.currentUser() !== null);
  isAdmin = computed(() => this.currentUser()?.role === 'admin');
  displayName = computed(() => this.currentUser()?.name ?? 'Invitado');

  loginAsReader() {
    this.currentUserSignal.set({
      id: 1,
      name: 'Lector Demo',
      role: 'reader',
    });
  }

  loginAsAdmin() {
    this.currentUserSignal.set({
      id: 2,
      name: 'Admin Demo',
      role: 'admin',
    });
  }

  logout() {
    this.currentUserSignal.set(null);
  }
}
