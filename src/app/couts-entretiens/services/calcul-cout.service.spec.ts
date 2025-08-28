import { TestBed } from '@angular/core/testing';

import { CalculCoutService } from './calcul-cout.service';

describe('CalculCoutService', () => {
  let service: CalculCoutService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CalculCoutService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
