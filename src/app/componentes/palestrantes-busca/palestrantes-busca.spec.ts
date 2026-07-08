import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalestrantesBusca } from './palestrantes-busca';

describe('PalestrantesBusca', () => {
  let component: PalestrantesBusca;
  let fixture: ComponentFixture<PalestrantesBusca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalestrantesBusca],
    }).compileComponents();

    fixture = TestBed.createComponent(PalestrantesBusca);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
