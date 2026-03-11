import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PatientFormComponent } from './patient/patient-form/patient-form.component';

const routes: Routes = [{
  //Creamos la ruta para el formulario de paciente
  path : '',
  component : PatientFormComponent
}];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
