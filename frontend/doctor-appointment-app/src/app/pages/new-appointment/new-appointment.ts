import { Component } from '@angular/core';
import { USERS } from '../../constants/constants';
import { User } from '../../model/user.model';

@Component({
  imports: [],
  selector: 'app-new-appointment',
  styleUrl: './new-appointment.css',
  templateUrl: './new-appointment.html',
})
export class NewAppointment {
  users: User[] = USERS;
}
