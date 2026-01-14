import { create } from 'zustand';

interface Ride {
  id: string;
  pickup_address: string;
  dropoff_address: string;
  estimated_fare: number;
  status: 'SEARCHING' | 'ACCEPTED' | 'ARRIVED' | 'STARTED' | 'COMPLETED' | 'CANCELLED';
  driver?: {
    name: string;
    phone: string;
    vehicle_number: string;
    vehicle_model: string;
    rating: number;
  };
}

interface RideAlert {
  type: 'RIDE_ACCEPTED' | 'DRIVER_ARRIVED' | 'RIDE_STARTED' | 'RIDE_COMPLETED' | 'RIDE_CANCELLED';
  title: string;
  message: string;
  data?: any;
}

interface RideState {
  currentRide: Ride | null;
  activeAlert: RideAlert | null;
  setRide: (ride: Ride) => void;
  updateRideStatus: (status: Ride['status'], driverDetails?: Ride['driver']) => void;
  setAlert: (alert: RideAlert | null) => void;
  clearRide: () => void;
}

const useRideStore = create<RideState>((set) => ({
  currentRide: null,
  activeAlert: null,
  setRide: (ride) => set({ currentRide: ride }),
  updateRideStatus: (status, driverDetails) =>
    set((state) => ({
      currentRide: state.currentRide
        ? {
          ...state.currentRide,
          status: status.toUpperCase() as Ride['status'],
          driver: driverDetails || state.currentRide.driver
        }
        : null,
    })),
  setAlert: (alert) => set({ activeAlert: alert }),
  clearRide: () => set({ currentRide: null, activeAlert: null }),
}));

export default useRideStore;
