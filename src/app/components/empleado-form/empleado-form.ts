import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmpleadoService } from '../../services/empleado';
import { ActivatedRoute, Router } from '@angular/router'; // 1. IMPORTAR ROUTER
import { Empleado } from '../../models/empleado';

@Component({
  selector:'app-empleado-form',
  imports:[ReactiveFormsModule],
  templateUrl:'./empleado-form.html',
  styleUrl:'./empleado-form.css'
})
export class EmpleadoForm implements OnInit {
  empleadoID: any;

  empleadoForm: FormGroup;
  nombre: FormControl;
  puesto: FormControl;
  oficina: FormControl;
  salario: FormControl;

  selectEmpleado?: Empleado;

  // 2. INYECTAR ROUTER EN EL CONSTRUCTOR
  constructor(
    private route: ActivatedRoute, 
    private router: Router, 
    public empleadoService: EmpleadoService
  ) {

    this.nombre = new FormControl('',Validators.required);
    this.puesto = new FormControl('',Validators.required);
    this.oficina = new FormControl('',Validators.required);
    this.salario = new FormControl('',[Validators.required, Validators.pattern('^[0-9]+$')]); 

    this.empleadoForm = new FormGroup({
      name: this.nombre,
      position: this.puesto,
      office: this.oficina,
      salary: this.salario
    });
  }

  ngOnInit(): void {
    this.empleadoID = this.route.snapshot.params['empleadoID']; 
    if (this.empleadoID) {
      this.llamarEmpleado(this.empleadoID);
    }
  }

  llamarEmpleado(empleadoID: number): void { 
    this.empleadoService.getEmpleado(empleadoID).subscribe(
      {
        next: (data) => {
          this.selectEmpleado = data;
          console.log(this.selectEmpleado);
          this.empleadoForm.patchValue({
            name: this.selectEmpleado.name,
            position: this.selectEmpleado.position,
            office: this.selectEmpleado.office,
            salary: this.selectEmpleado.salary
          });
        },
        error: (error) => {
          console.error('Error al obtener el empleado:', error);
        }
      }
    );
  }

  handleSubmit(): void {
    if (this.empleadoForm.invalid) return; // Validación de seguridad

    console.log(this.empleadoForm.value);
    
    if (this.empleadoID) { /* MODO ACTUALIZAR */
      this.empleadoService.putEmpleado(this.empleadoID, this.empleadoForm.value).subscribe(
        {
          next: (data: any) => {
            console.log(data);
            
            // 3. AQUÍ SE MUESTRA EL MENSAJE QUE PROVIENE DEL BACKEND
            alert(data.status || '¡Empleado actualizado con éxito!');
            
            this.empleadoForm.reset(); // El reset se ejecuta tras el éxito
            this.router.navigate(['/']); // Devuelve al usuario a la página de la tabla
          },
          error: (error) => {
            console.error('Error al actualizar el empleado:', error);
            alert('Error al intentar actualizar el empleado');
          }
        }
      );
    }
    else { /* MODO CREAR */
      console.log('aqui',this.empleadoForm.value);
      this.empleadoService.postEmpleado(this.empleadoForm.value).subscribe({
        next: (data) => {
          console.log(data);
          
          alert('¡Empleado creado con éxito!');
          
          this.empleadoForm.reset(); 
          this.router.navigate(['/']); // Devuelve al usuario a la página de la tabla
        },
        error: (error) => {
          console.error('Error al crear el empleado:', error);
          alert('Error al intentar crear el empleado');
        }
      });
    }

    // SE ELIMINÓ EL RESET DE AQUÍ AFUERA PARA EVITAR COMPORTAMIENTOS ASÍNCRONOS INCORRECTOS
  }
}

  
