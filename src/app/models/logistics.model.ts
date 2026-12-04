export interface Vehicle {
    id: string;
    name: string;
    maxPayloadKg: number;
}

export interface Parcel {
    id: string;
    recipient: string;
    weightKg: number;
    vehicleId: string | null;
    }

export const MOCK_VEHICLES: Vehicle[] = [
    {
        id: 'cargo-bike',
        name: 'Cargo-Bike',
        maxPayloadKg: 150,
    },
    {
        id: 'e-van',
        name: 'e-Van',
        maxPayloadKg: 500,
    },
];

export const MOCK_PARCELS: Parcel[] = [
    {
        id: 'PKG-101',
        recipient: 'Camille Martin',
        weightKg: 20,
        vehicleId: 'cargo-bike',
    },
    {
        id: 'PKG-102',
        recipient: 'Ethan Robert',
        weightKg: 100,
        vehicleId: 'e-van',
    },
    {
        id: 'PKG-103',
        recipient: "Client <img src=x onerror=alert('XSS')>",
        weightKg: 5,
        vehicleId: null,
    },
    {
        id: 'PKG-104',
        recipient: 'Mila Laurent',
        weightKg: -10,
        vehicleId: 'unknownvehicle',
    },
];