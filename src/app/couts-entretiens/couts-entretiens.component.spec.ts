import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoutsEntretiensComponent } from './couts-entretiens.component';

describe('CoutsEntretiensComponent', () => {
  let component: CoutsEntretiensComponent;
  let fixture: ComponentFixture<CoutsEntretiensComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CoutsEntretiensComponent]
    });
    fixture = TestBed.createComponent(CoutsEntretiensComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
