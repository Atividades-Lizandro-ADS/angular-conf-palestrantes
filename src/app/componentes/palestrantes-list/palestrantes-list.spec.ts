import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalestrantesList } from './palestrantes-list';

describe('PalestrantesList', () => {
  let component: PalestrantesList;
  let fixture: ComponentFixture<PalestrantesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalestrantesList],
    }).compileComponents();

    fixture = TestBed.createComponent(PalestrantesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
