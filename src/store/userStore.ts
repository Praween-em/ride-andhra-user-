
import { create } from 'zustand';
import { getRating } from '../api/authAPI';

// Define the shape of the user object
interface User {
  id: string;
  name: string;
  phoneNumber: string;
  role: 'user';
  accessToken?: string;
  rating?: number; // Add rating property
  rider_pin?: string; // Add rider_pin property
}

// Define the shape of the store
interface UserState {
  user: User | null;
  // Simulate login by setting a user. In a real app, this would involve a token.
  setUser: (user: User) => void;
  // Simulate logout
  clearUser: () => void;
  fetchUserRating: () => Promise<void>; // Add fetchUserRating
}

const useUserStore = create<UserState>((set, get) => ({
  user: null, // Initially, no user is logged in
  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
  fetchUserRating: async () => {
    const currentUser = get().user;
    if (currentUser) {
      try {
        const { rating } = await getRating();
        set((state) => ({
          user: state.user ? { ...state.user, rating } : null,
        }));
      } catch (error) {
        console.error('Failed to fetch user rating:', error);
      }
    }
  },
}));

export default useUserStore;
