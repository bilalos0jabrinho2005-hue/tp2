import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormulaireContactComponent } from './formulaire-contact';

describe('FormulaireContact', () => {
  let component: FormulaireContactComponent;
  let fixture: ComponentFixture<FormulaireContactComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormulaireContactComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FormulaireContactComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
