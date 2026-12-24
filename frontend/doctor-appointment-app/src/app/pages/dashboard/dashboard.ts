import { Component, inject, OnInit, signal } from '@angular/core';
import { User } from '../../model/user.model';
import { AuthStorageService } from '../../services/auth-storage-service';
import { Appointment } from '../../model/appointment.model';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard implements OnInit {
  loggedInUser: User | null = inject(AuthStorageService).getLoggedUser();
  appointments = signal<Appointment[]>([]);
  http = inject(HttpClient);
  authStorageService = inject(AuthStorageService);

  ngOnInit(): void {
    this.getAllAppointments();
  }

  private getAllAppointments() {
    this.http.get<Appointment[]>('http://localhost:8080/appointments').subscribe({
      next: (res) => {
        // show only those appointments that are for the doctor/patient
        // that is currently logged in
        const loggedUser = this.authStorageService.getLoggedUser();
        if (loggedUser?.role === 'patient') {
          const appointments = res.filter((app) => app.patientEmail === loggedUser.email);
          this.appointments.set(appointments);
        } else if (loggedUser?.role === 'doctor') {
          const appointments = res.filter((app) => app.doctorEmail === loggedUser.email);
          this.appointments.set(appointments);
        }
      },
      error: (error: Error) => {
        this.authStorageService.alert('Error: ' + error.message);
      },
    });
  }
}
