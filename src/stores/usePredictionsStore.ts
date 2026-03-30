import { create } from 'zustand';

export interface Prediction {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeFlag: string;
  awayFlag: string;
  prediction: string;
  confidence: 'high' | 'medium' | 'low';
  confidenceValue: number;
  odds: number;
  sport: string;
  league: string;
  kickoffTime: string;
  explanation?: string;
}

interface PredictionsState {
  predictions: Prediction[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setPredictions: (predictions: Prediction[]) => void;
  addPrediction: (prediction: Prediction) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  refreshPredictions: () => Promise<void>;
}

// Mock initial predictions
const MOCK_PREDICTIONS: Prediction[] = [
  {
    id: '1',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    homeFlag: '🇬🇧',
    awayFlag: '🇬🇧',
    prediction: 'Arsenal Win',
    confidence: 'high',
    confidenceValue: 78,
    odds: 1.85,
    sport: 'soccer',
    league: 'Premier League',
    kickoffTime: 'Today, 3:00 PM',
    explanation: 'Arsenal strong home form, Chelsea injuries',
  },
  {
    id: '2',
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    homeFlag: '🏀',
    awayFlag: '🏀',
    prediction: 'Over 225.5',
    confidence: 'medium',
    confidenceValue: 65,
    odds: 1.95,
    sport: 'basketball',
    league: 'NBA',
    kickoffTime: 'Today, 7:30 PM',
    explanation: 'High pace matchup, recent offensive trends',
  },
  {
    id: '3',
    homeTeam: 'Chiefs',
    awayTeam: 'Ravens',
    homeFlag: '🏈',
    awayFlag: '🏈',
    prediction: 'Chiefs -3.5',
    confidence: 'high',
    confidenceValue: 72,
    odds: 1.91,
    sport: 'football',
    league: 'NFL',
    kickoffTime: 'Tomorrow, 8:15 PM',
    explanation: 'Mahomes at home, Ravens defensive injuries',
  },
];

export const usePredictionsStore = create<PredictionsState>()((set) => ({
  predictions: MOCK_PREDICTIONS,
  isLoading: false,
  error: null,
  
  setPredictions: (predictions) => {
    set({ predictions });
  },
  
  addPrediction: (prediction) => {
    set((state) => ({
      predictions: [prediction, ...state.predictions],
    }));
  },
  
  setLoading: (loading) => {
    set({ isLoading: loading });
  },
  
  setError: (error) => {
    set({ error });
  },
  
  refreshPredictions: async () => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      set({ predictions: MOCK_PREDICTIONS, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to load predictions', isLoading: false });
    }
  },
}));
