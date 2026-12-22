import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { LOGGED_USER_KEY } from '../constants/constants';
import { User } from '../model/user.model';

@Injectable({ providedIn: 'root' })
export class AuthStorageService {
  private isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  getLoggedUser(): User | null {
    if (!this.isBrowser) return null;
    const data = localStorage.getItem(LOGGED_USER_KEY);
    return data ? (JSON.parse(data) as User) : null;
  }

  isLoggedIn(): boolean {
    return this.getLoggedUser() !== null;
  }

  alert(msg: string) {
    if (this.isBrowser) {
      alert(msg);
    }
  }
}
