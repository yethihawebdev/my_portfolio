import { create } from 'zustand';

interface PortfolioState {
  isIntroFinished: boolean;
  finishIntro: () => void;
}

export const usePortfolioStore = create<PortfolioState>((set) => ({
  isIntroFinished: false,
  finishIntro: () => set({ isIntroFinished: true }),
}));