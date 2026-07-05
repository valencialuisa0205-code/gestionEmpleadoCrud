import { Component, OnInit } from '@angular/core';
import { Empleado } from '../../models/empleado';
import { ActivatedRoute } from '@angular/router';
import { EmpleadoService } from '../../services/empleado';

@Component({
  selector: 'app-empleado-detalle',
  imports: [],
  templateUrl: './empleado-detalle.html',
  styleUrl: './empleado-detalle.css',
})
export class EmpleadoDetalle implements OnInit {
  selectEmpleado?: Empleado

  constructor(private router: ActivatedRoute, private empleadoService: EmpleadoService){}

  ngOnInit(): void {
      const empleadoID= this.router.snapshot.params["empleadoID"];
      this.getEmpleado(empleadoID);
  }

 getEmpleado(id: number): void {
  this.empleadoService.getEmpleado(id).subscribe({
    next: (data) => {
      this.selectEmpleado = data as Empleado;  
    },
    error: (error) => {
      console.log(error);
    }
  });
}

editEmpleado(id: string): void {
    console.log('Editar empleado con id:', id);
    // aquí puedes navegar a la ruta de edición
    // this.router.navigate(['/empleadoseditar', id]);
  }

 
}





  

  



                                                              
