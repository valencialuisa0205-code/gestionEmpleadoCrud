import { Component, Injectable } from '@angular/core';
import { EmpleadoComponents} from '../../components/empleado/empleado'; 

@Component({
  selector: 'app-empleado-list',
  imports: [EmpleadoComponents], 
  templateUrl: './empleado-list.html',
  styleUrl: './empleado-list.css'
})
export class EmpleadoList {
   
  
}

