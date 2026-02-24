import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginasWeb } from './paginas-web';

describe('PaginasWeb', () => {
  let component: PaginasWeb;
  let fixture: ComponentFixture<PaginasWeb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginasWeb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginasWeb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
