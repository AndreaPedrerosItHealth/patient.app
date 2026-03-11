import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PatienService, Patient } from 'src/app/service/patien.service';

@Component({
  selector: 'app-patient-form',
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.css']
})
export class PatientFormComponent {
  //variables para almacenar los datos del paciente
  patient: Patient[] = []

  //variable para almacenar el formulario reactivo
  patientForm: FormGroup = this.fb.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
    tipoDocumento: ['', Validators.required],
    numeroDocumento: ['', [Validators.required, Validators.minLength(5)]],
    cumpleanos: ['', Validators.required],
    correoElectronico: ['', Validators.email]
  })

  //variable para almacenar el mensaje 
  resumen = "";

  //areglo para tipos de docuementos
  tiposDocumento = [
    { name: 'Cédula de Ciudadanía' },
    { name: 'Cédula de Extranjería' },
    { name: 'Tarjeta de Identidad' }
  ];

  //cosntructor para inyectar el servicio
  constructor(private patientService: PatienService, private fb: FormBuilder) { }

  //implematcipon de NgOnInit para obtener los datos del paciente
  ngOnInit(): void {
    this.patient = this.patientService.getPatiene();
  }

  //implementacion del método para agregar un nuevo paciente
  crearPaciente() {

    if (this.patientForm.invalid) {
      //validamos que el formulario no este valido  y enviamos una alerta
      window.alert('El formulario es inválido')
      //marcamos los campos como tocados
      this.patientForm.markAllAsTouched();
    } else {
      //adicionamos el nuevo paciente a la lista de pacientes 
      let newPaciente = this.patientForm.value;
      this.patientService.addPatient(newPaciente);
      //mostramos alerta
      window.alert('Paciente creado exitosamente');
      //me muestra el resumen de la creacion del paciente
      this.resumen = 'El paciente ' + newPaciente.nombre + ' ' + newPaciente.apellido + ' ha sido creado exitosamente.';
      //receteamos el formulario
      this.patientForm.reset();
      //ocultamos el resumen d
      setTimeout(() => {
        this.resumen = '';
      }, 4000);
    }
  }
}
