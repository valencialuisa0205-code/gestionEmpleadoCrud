import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpleadoDetalle } from './empleado-detalle';

describe('EmpleadoDetalle', () => {
  let component: EmpleadoDetalle;
  let fixture: ComponentFixture<EmpleadoDetalle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpleadoDetalle],
    }).compileComponents();

    fixture = TestBed.createComponent(EmpleadoDetalle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
