import { Component, inject, signal } from '@angular/core';
import { USERS } from '../../constants/constants';
import { User } from '../../model/user.model';
import { HttpClient } from '@angular/common/http';
import { Appointment } from '../../model/appointment.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-new-appointment',
  styleUrl: './new-appointment.css',
  templateUrl: './new-appointment.html',
})
export class NewAppointment {
  users: User[] = USERS;
  http = inject(HttpClient);
  router = inject(Router);
  patientEmail = signal<string>('');
  doctorEmail = signal<string>('');
  date = signal<string>('');
  time = signal<string>('');

  private onSubmit() {
    if (!this.patientEmail() || !this.doctorEmail() || !this.date() || !this.time()) {
      alert('Please provide valid values.');
      return;
    }
    const appointment: Appointment = {
      patientEmail: this.patientEmail(),
      doctorEmail: this.doctorEmail(),
      date: this.date(),
      time: this.time(),
    };
    this.http.post<Appointment>('http://localhost:8080/appointments', appointment).subscribe({
      next: () => {
        alert('Successfully created the appointment.');
        this.patientEmail.set('');
        this.doctorEmail.set('');
        this.date.set('');
        this.time.set('');
        this.router.navigateByUrl('/dashboard');
      },
      error: (error: Error) => {
        alert('Error: ' + error.message);
      },
    });
  }
}
