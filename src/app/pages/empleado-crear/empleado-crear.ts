import { Component } from '@angular/core';
import { EmpleadoForm } from '../../components/empleado-form/empleado-form';

@Component({
  selector: 'app-empleado-crear',
  imports: [EmpleadoForm],
  templateUrl: './empleado-crear.html',
  styleUrl: './empleado-crear.css',
})
export class EmpleadoCrear {}
