import { create } from 'zustand';
type AppState = {
  token: string | null;
  wsUrl: string | null;
  roomName: string;
  participantName: string;
  isConnected: boolean;
  setConnectionDetails: (details: { token: string; wsUrl: string; roomName: string; participantName: string }) => void;
  setConnected: (isConnected: boolean) => void;
  disconnect: () => void;
};
export const useAppStore = create<AppState>((set) => ({
  token: null,
  wsUrl: null,
  roomName: '',
  participantName: '',
  isConnected: false,
  setConnectionDetails: (details) => set({
    token: details.token,
    wsUrl: details.wsUrl,
    roomName: details.roomName,
    participantName: details.participantName,
    isConnected: false, // Reset connection status when new details are set
  }),
  setConnected: (isConnected) => set({ isConnected }),
  disconnect: () => set({
    token: null,
    wsUrl: null,
    isConnected: false,
  }),
}));