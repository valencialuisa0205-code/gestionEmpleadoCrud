import { Component, OnInit, ChangeDetectorRef } from '@angular/core'; // 1. Importar ChangeDetectorRef
import { EmpleadoService } from '../../services/empleado'; 
import { Empleado } from '../../models/empleado';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empleado',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './empleado.html',
  styleUrl: './empleado.css'
})
export class EmpleadoComponents implements OnInit {
  
  constructor(
    public empleadoService: EmpleadoService,
    private cdr: ChangeDetectorRef // 2. Inyectarlo aquí
  ) {}

  ngOnInit() {
    this.getEmpleado();
  }

  getEmpleado() {
    this.empleadoService.getEmpleados().subscribe({
      next: (data) => {
        // 3. Asignamos los datos al servicio
        this.empleadoService.empleados = data as Empleado[];
        
        console.log('Datos asignados:', this.empleadoService.empleados);
        
        
        this.cdr.detectChanges(); 
      },
      error: (error) => {
        console.error("Error al traer datos del servidor:", error);
      }
    });
  }

  deleteEmpleado(id: any) {
    if (confirm('¿Estás seguro de eliminar este empleado?')) {
      this.empleadoService.deleteEmpleado(id).subscribe({
        next: () => {
          this.getEmpleado(); // Recarga y vuelve a forzar el renderizado
        },
        error: (error) => console.error("Error al eliminar:", error)
      });
    }
  }
}
