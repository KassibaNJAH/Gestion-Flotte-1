import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlertesPageComponent } from './alertes-page.component';

describe('AlertesPageComponent', () => {
  let component: AlertesPageComponent;
  let fixture: ComponentFixture<AlertesPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AlertesPageComponent]
    });
    fixture = TestBed.createComponent(AlertesPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
