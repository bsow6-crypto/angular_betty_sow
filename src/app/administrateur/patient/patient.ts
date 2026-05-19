import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { PatientService } from '../../patient-service';

@Component({
  selector: 'app-patient',
  imports: [AsyncPipe],
  templateUrl: './patient.html',
  styleUrl: './patient.css',
})
export class Patient implements OnInit {

  title = 'Patients';

  Patients2!: any;

  loading = true;

  constructor(
    private router: Router,
    private http: HttpClient,
    private service: PatientService,
  ) {}

  ngOnInit() {

    console.log('Le composant Patient a été initialisé');

    this.service.getPatients().subscribe(
      (res) => {
        this.Patients2 = res;
        console.log(res);
      },

      (error) => {
        console.error('Erreur lors de la récupération des patients', error);
      }
    );
  }

  getSomme(a: number, b: number): number {
    return a + b;
  }

  getEmail(): string {
    return "exemple@gmail.com";
  }

  getInfoPatient() {
    this.router.navigate(['administration/direction']);
  }

  editPatient(item: any) {
    console.log("Modification des informations du patient");
    console.log(item);

    this.router.navigate(['administration/edit-patient', item.id]);
  }

  deletePatient(id: any) {

    if (confirm("Êtes-vous sûr de vouloir supprimer ce patient ?")) {

      this.service.deletePatient(id).subscribe(
        (res) => {
          this.router.navigate(['administration/patient']);
        },

        (error) => {
          console.log("Erreur lors de la suppression du patient");
          console.log(error);
        }
      );
    }
  }
}