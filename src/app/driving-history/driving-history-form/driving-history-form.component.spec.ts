import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrivingHistoryFormComponent } from './driving-history-form.component';

describe('DrivingHistoryFormComponent', () => {
  let component: DrivingHistoryFormComponent;
  let fixture: ComponentFixture<DrivingHistoryFormComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DrivingHistoryFormComponent]
    });
    fixture = TestBed.createComponent(DrivingHistoryFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
