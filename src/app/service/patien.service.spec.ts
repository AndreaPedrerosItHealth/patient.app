import { TestBed } from '@angular/core/testing';

import { PatienService } from './patien.service';

describe('PatienService', () => {
  let service: PatienService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PatienService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
