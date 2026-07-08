import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalestrantesErro } from './palestrantes-erro';

describe('PalestrantesErro', () => {
  let component: PalestrantesErro;
  let fixture: ComponentFixture<PalestrantesErro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalestrantesErro],
    }).compileComponents();

    fixture = TestBed.createComponent(PalestrantesErro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
