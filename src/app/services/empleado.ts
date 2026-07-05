import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core'; // Se eliminó 'Service' que no existe en angular/core
import { Observable } from 'rxjs';
import { Empleado } from '../models/empleado';

@Injectable({
    providedIn: "root"
})
export class EmpleadoService {
    readonly URL_API = "http://localhost:3000/empleados";
    
    // CORRECCIÓN 1: Cambiado de EmpleadoService[] a Empleado[]
    empleados: Empleado[] = []; 
    selectedEmpleado: Empleado;

    constructor(private http: HttpClient) {
        this.selectedEmpleado = new Empleado();
    }

    // CORRECCIÓN 2: Tipado del retorno para que TypeScript sepa qué recibe el componente
    getEmpleados(): Observable<Empleado[]> {
        return this.http.get<Empleado[]>(this.URL_API);
    }
    
    getEmpleado(id: number): Observable<Empleado> {
        // CORRECCIÓN 3: Cambiado comillas dobles "" por comillas invertidas `` para que funcione la interpolación ${}
        return this.http.get<Empleado>(`${this.URL_API}/${id}`);

    }
    
    postEmpleado(empleado: Empleado) {
        return this.http.post(this.URL_API, empleado);
    }
    
    putEmpleado(_id: any, empleado: Empleado) {
        return this.http.put(`${this.URL_API}/${_id}`, empleado);
    }

    deleteEmpleado(_id: any) {
        return this.http.delete(`${this.URL_API}/${_id}`);
    }

}
