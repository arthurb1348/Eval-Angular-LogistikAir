import { TestBed } from '@angular/core/testing';
import { FleetDispatchService } from './fleet-dispatch.service';

describe('FleetDispatchService', () => {
  let service: FleetDispatchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FleetDispatchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
