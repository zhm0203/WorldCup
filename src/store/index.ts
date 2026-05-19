import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Team } from '@/types';

interface AppState {
  favoriteTeams: Team[];
  toggleFavoriteTeam: (team: Team) => void;
  removeFavoriteTeam: (teamId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      favoriteTeams: [],
      toggleFavoriteTeam: (team) =>
        set((state) => {
          const isFavorite = state.favoriteTeams.some(t => t.id === team.id);
          return {
            favoriteTeams: isFavorite
              ? state.favoriteTeams.filter(t => t.id !== team.id)
              : [...state.favoriteTeams, team],
          };
        }),
      removeFavoriteTeam: (teamId) =>
        set((state) => ({
          favoriteTeams: state.favoriteTeams.filter(t => t.id !== teamId),
        })),
    }),
    {
      name: 'world-cup-storage',
    }
  )
);
