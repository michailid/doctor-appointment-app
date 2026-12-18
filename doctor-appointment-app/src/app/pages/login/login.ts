import { Component, signal } from '@angular/core';
import { User } from '../../model/user.model';
import { LOGGED_USER_KEY } from '../../constants/constants';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  users: User[] = [
    { email: 'admin1@gmail.com', password: 'a112345', role: 'admin' },
    { email: 'patient1@gmail.com', password: 'p112345', role: 'patient' },
    { email: 'doctor1@gmail.com', password: 'd112345', role: 'doctor' },
    { email: 'doctor2@gmail.com', password: 'd212345', role: 'doctor' },
  ];
  isLoggedIn = signal<boolean>(false);
  loggedInUser: User | undefined;
  returnUrl: string = '/';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';
  }

  onLogin(user: User) {
    this.loggedInUser = this.users.find(
      (u) => user.email === u.email && user.password === u.password,
    );

    if (this.loggedInUser) {
      localStorage.setItem(LOGGED_USER_KEY, JSON.stringify(this.loggedInUser));
      this.router.navigateByUrl(this.returnUrl === '/' ? '/dashboard' : this.returnUrl);
    }
  }
}
