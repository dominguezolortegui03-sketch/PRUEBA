import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NuevoFormulario } from './nuevo-formulario';

describe('NuevoFormulario', () => {
  let component: NuevoFormulario;
  let fixture: ComponentFixture<NuevoFormulario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NuevoFormulario]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NuevoFormulario);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
