import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpleadoCrear } from './empleado-crear';

describe('EmpleadoCrear', () => {
  let component: EmpleadoCrear;
  let fixture: ComponentFixture<EmpleadoCrear>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpleadoCrear],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpleadoCrear);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
