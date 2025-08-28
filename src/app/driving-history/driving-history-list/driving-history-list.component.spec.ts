import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DrivingHistoryListComponent } from './driving-history-list.component';

describe('DrivingHistoryListComponent', () => {
  let component: DrivingHistoryListComponent;
  let fixture: ComponentFixture<DrivingHistoryListComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DrivingHistoryListComponent]
    });
    fixture = TestBed.createComponent(DrivingHistoryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
