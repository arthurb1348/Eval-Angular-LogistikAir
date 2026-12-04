import { Component, computed, inject } from '@angular/core';
import { VehicleCardComponent } from './components/vehicle-card/vehicle-card.component';
import { FleetDispatchService } from './services/fleet-dispatch.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [VehicleCardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly fleet = inject(FleetDispatchService);

  protected readonly vehicleCards = computed(() => {
    const parcels = this.fleet.parcels();

    return this.fleet.vehicles.map((vehicle) => {
      const assignedParcels = parcels.filter(
        (parcel) => parcel.vehicleId === vehicle.id,
      );

      const currentLoadKg = assignedParcels.reduce(
        (total, parcel) => total + parcel.weightKg,
        0,
      );

      return { vehicle, parcels: assignedParcels, currentLoadKg };
    });
  });
}
