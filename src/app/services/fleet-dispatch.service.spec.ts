import { TestBed } from '@angular/core/testing';
import { FleetDispatchService } from './fleet-dispatch.service';
import { describe, expect, it } from 'vitest';
import { MOCK_PARCELS } from '../models/logistics.model';

describe('FleetDispatchService', () => {
  let service: FleetDispatchService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FleetDispatchService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('affecte un colis et met à jour le poids total embarqué', () => {
    const service = TestBed.inject(FleetDispatchService);

    expect(service.totalLoadedKg()).toBe(120);
    expect(service.unassignedCount()).toBe(2);

    service.assignParcel('PKG-103', 'cargo-bike');

    const parcel = service.parcels().find((item) => item.id === 'PKG-103');

    expect(parcel?.vehicleId).toBe('cargo-bike');
    expect(service.totalLoadedKg()).toBe(125);
    expect(service.unassignedCount()).toBe(1);
    expect(service.errorMessage()).toBe('');
  });

  it('normalise un poids négatif et bloque une affectation en surcharge', () => {
    MOCK_PARCELS.push({
      id: 'TEST-131',
      recipient: 'Colis de test',
      weightKg: 131,
      vehicleId: null,
    });

    try {
      const service = new FleetDispatchService();

      const normalizedParcel = service.parcels().find(
        (parcel) => parcel.id === 'PKG-104',
      );
      expect(normalizedParcel?.weightKg).toBe(1);
      expect(normalizedParcel?.vehicleId).toBeNull();

      // Vérifie que le colis de test est bien chargé avant l'affectation.
      expect(service.parcels()).toContainEqual(
        expect.objectContaining({
          id: 'TEST-131',
          weightKg: 131,
          vehicleId: null,
        }),
      );

      service.assignParcel('TEST-131', 'cargo-bike');

      const refusedParcel = service.parcels().find(
        (parcel) => parcel.id === 'TEST-131',
      );
      expect(refusedParcel?.vehicleId).toBeNull();
      expect(service.totalLoadedKg()).toBe(120);
      expect(service.errorMessage()).toContain('151 kg');
      expect(service.errorMessage()).toContain('150 kg');
    } finally {
      MOCK_PARCELS.pop();
    }
  });
});
