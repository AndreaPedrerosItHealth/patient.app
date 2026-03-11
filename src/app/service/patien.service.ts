import { Injectable } from '@angular/core';

//modelo para almacenar los datos del paciente
export interface Patient {
  nombre: string;
  apellido: string;
  tipoDocumento: string;
  numeroDocumento: string;
  cumpleanos: string;
  correoElectronico: string;
}

@Injectable({
  providedIn: 'root'
})
export class PatienService {

  //variable para almacenar los datos del paciente
  patient: Patient[] = []

  constructor() { }

  //servicio para obtener
  getPatiene() {
    return this.patient;
  }

  //servicio para agregar un nuevo paciente
  addPatient(patient: Patient) {
    this.patient.push(patient);
  }
}
