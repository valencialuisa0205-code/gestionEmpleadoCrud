import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { EmpleadoList } from './pages/empleado-list/empleado-list';
import { EmpleadoDetalle } from './pages/empleado-detalle/empleado-detalle';
import { EmpleadoCrear } from './pages/empleado-crear/empleado-crear';

export const routes: Routes = [
   { path: '', component: Home },
   { path: 'empleados', component: EmpleadoList },
   { path: 'empleados/:EmpleadoID', component: EmpleadoDetalle },
   { path: "empleadocrear", component: EmpleadoCrear},
   { path: "empleadocrear/:empleadoID", component: EmpleadoCrear}

];


