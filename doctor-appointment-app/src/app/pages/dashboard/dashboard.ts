import { Component, inject } from '@angular/core';
import { User } from '../../model/user.model';
import { AuthStorageService } from '../../services/auth-storage-service';

@Component({
  imports: [],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  loggedInUser: User | null = inject(AuthStorageService).getLoggedUser();

  constructor() {}
}
