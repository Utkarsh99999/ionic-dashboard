import { inject, Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private router = inject(Router)

  // 🔥 Global state
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  // 🔥 Store user globally
  private userSubject = new BehaviorSubject<any>(this.getUserFromStorage());
  user$ = this.userSubject.asObservable();

  constructor() {}

  // ✅ Check token
  private hasToken(): boolean {
    return !!localStorage.getItem('token');
  }

  // ✅ Get user from storage
  private getUserFromStorage() {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  // ✅ LOGIN (IMPORTANT)
  login(token: string, user?: any) {

    localStorage.setItem('token', token);

    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
      this.userSubject.next(user);
    }

    this.isLoggedInSubject.next(true);
  }

  // ✅ LOGOUT
  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.isLoggedInSubject.next(false);
    this.userSubject.next(null);
    this.router.navigate(['/login']);
  }

  // ✅ GET TOKEN
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // ✅ SYNC (on app load)
  checkAuth() {
    this.isLoggedInSubject.next(this.hasToken());
    this.userSubject.next(this.getUserFromStorage());
  }
}