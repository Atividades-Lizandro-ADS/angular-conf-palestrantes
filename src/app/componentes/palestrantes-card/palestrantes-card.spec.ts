import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalestrantesCard } from './palestrantes-card';

describe('PalestrantesCard', () => {
  let component: PalestrantesCard;
  let fixture: ComponentFixture<PalestrantesCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalestrantesCard],
    }).compileComponents();

    fixture = TestBed.createComponent(PalestrantesCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
