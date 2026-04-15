import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Commades } from './commades';

describe('Commades', () => {
  let component: Commades;
  let fixture: ComponentFixture<Commades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Commades],
    }).compileComponents();

    fixture = TestBed.createComponent(Commades);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
