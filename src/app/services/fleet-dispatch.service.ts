import { computed, Service, signal } from '@angular/core';
import {
    MOCK_PARCELS,
    MOCK_VEHICLES,
    type Parcel,
} from '../models/logistics.model';

@Service()
export class FleetDispatchService {
    readonly vehicles = MOCK_VEHICLES;

    private readonly parcelState = signal<Parcel[]>(
        MOCK_PARCELS.map((parcel) => {
            const vehicleExists = this.vehicles.some(
                (vehicle) => vehicle.id === parcel.vehicleId,
            );

            return {
                ...parcel,
                weightKg:
                parcel.weightKg <= 0 || Number.isNaN(parcel.weightKg)
                    ? 1
                    : parcel.weightKg,
                vehicleId: vehicleExists ? parcel.vehicleId : null,
            };
        }),
    );

    readonly parcels = this.parcelState.asReadonly();
    readonly errorMessage = signal('');

    readonly unassignedParcels = computed(() =>
        this.parcels().filter((parcel) => parcel.vehicleId === null),
    );

    readonly unassignedCount = computed(() => this.unassignedParcels().length);

    readonly totalLoadedKg = computed(() =>
        this.parcels().reduce((total, parcel) => {
            return parcel.vehicleId === null ? total : total + parcel.weightKg;
        }, 0),
    );

    assignParcel(parcelId: string, vehicleId: string): void {
        this.errorMessage.set('');

        const parcel = this.parcels().find((item) => item.id === parcelId);
        const vehicle = this.vehicles.find((item) => item.id === vehicleId);

        if (!parcel || !vehicle || parcel.vehicleId === vehicleId) {
            return;
        }

        const currentLoadKg = this.parcels()
            .filter((item) => item.vehicleId === vehicleId)
            .reduce((total, item) => total + item.weightKg, 0);

        const nextLoadKg = currentLoadKg + parcel.weightKg;

        if (nextLoadKg > vehicle.maxPayloadKg) {
            this.errorMessage.set(
                `Affectation refusée pour ${parcel.id} : ${vehicle.name} atteindrait ` +
                `${nextLoadKg} kg pour une capacité maximale de ${vehicle.maxPayloadKg} kg.`,
            );
            return;
        }

        this.parcelState.update((parcels) =>
            parcels.map((item) =>
                item.id === parcelId ? { ...item, vehicleId } : item,
            ),
        );
    }

    removeParcel(parcelId: string): void {
        this.parcelState.update((parcels) =>
            parcels.map((parcel) =>
                parcel.id === parcelId ? { ...parcel, vehicleId: null } : parcel,
            ),
        );

        this.errorMessage.set('');
    }
}