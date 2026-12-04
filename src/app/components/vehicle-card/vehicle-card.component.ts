import { Component, input, output } from '@angular/core';
import type { Parcel, Vehicle } from '../../models/logistics.model';

@Component({
  imports: [],
  selector: 'app-vehicle-card',
  styleUrl: './vehicle-card.component.css',
  templateUrl: './vehicle-card.component.html',
})

export class VehicleCardComponent {
  readonly vehicle = input.required<Vehicle>();
  readonly parcels = input.required<Parcel[]>();
  readonly currentLoadKg = input.required<number>();

  readonly parcelRemoved = output<string>();
}
