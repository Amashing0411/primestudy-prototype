import { create } from 'zustand';

interface HeartState {
  hearts: number;
  decrementHeart: () => void;
  restoreHeartAd: () => void;
}

export const useHeartStore = create<HeartState>((set) => ({
  hearts: 10, 
  decrementHeart: () => set((state) => ({ hearts: Math.max(0, state.hearts - 1) })),
  restoreHeartAd: () => {
    // Acts like a real ad loading sequence
    alert("Loading sponsored ad... Please wait.");
    
    setTimeout(() => {
      set((state) => ({ hearts: Math.min(10, state.hearts + 1) }));
      alert("Ad completed! +1 Heart Restored. Keep up the great work!");
    }, 2000); // 2 second delay to mimic network request
  },
}));