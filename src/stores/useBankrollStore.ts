import { create } from 'zustand';

export interface Bet {
  id: string;
  match: string;
  prediction: string;
  stake: number;
  odds: number;
  result: 'win' | 'loss' | 'pending';
  profit: number;
  date: string;
}

export interface BankrollStats {
  currentBalance: number;
  startingBalance: number;
  totalProfit: number;
  roi: number;
  winRate: number;
  totalBets: number;
  wins: number;
  losses: number;
  avgStake: number;
}

interface BankrollState {
  bets: Bet[];
  stats: BankrollStats;
  isLoading: boolean;
  
  // Actions
  addBet: (bet: Bet) => void;
  updateBetResult: (id: string, result: 'win' | 'loss', profit: number) => void;
  deleteBet: (id: string) => void;
  setStartingBalance: (amount: number) => void;
  recalculateStats: () => void;
}

// Mock initial bets
const MOCK_BETS: Bet[] = [
  {
    id: '1',
    match: 'Arsenal vs Chelsea',
    prediction: 'Arsenal Win',
    stake: 50,
    odds: 1.85,
    result: 'win',
    profit: 42.5,
    date: 'Today',
  },
  {
    id: '2',
    match: 'Lakers vs Warriors',
    prediction: 'Over 225.5',
    stake: 40,
    odds: 1.95,
    result: 'win',
    profit: 38.0,
    date: 'Yesterday',
  },
  {
    id: '3',
    match: 'Chiefs vs Bills',
    prediction: 'Chiefs -3.5',
    stake: 60,
    odds: 1.91,
    result: 'loss',
    profit: -60,
    date: '2 days ago',
  },
  {
    id: '4',
    match: 'Real Madrid vs Barcelona',
    prediction: 'Real Win',
    stake: 45,
    odds: 2.1,
    result: 'win',
    profit: 49.5,
    date: '3 days ago',
  },
  {
    id: '5',
    match: 'Celtics vs Heat',
    prediction: 'Celtics -5.5',
    stake: 35,
    odds: 1.9,
    result: 'pending',
    profit: 0,
    date: 'Upcoming',
  },
];

const calculateStats = (bets: Bet[], startingBalance: number): BankrollStats => {
  const completedBets = bets.filter(b => b.result !== 'pending');
  const wins = completedBets.filter(b => b.result === 'win').length;
  const losses = completedBets.filter(b => b.result === 'loss').length;
  const totalProfit = completedBets.reduce((sum, b) => sum + b.profit, 0);
  const totalStaked = completedBets.reduce((sum, b) => sum + b.stake, 0);
  
  return {
    currentBalance: startingBalance + totalProfit,
    startingBalance,
    totalProfit,
    roi: totalStaked > 0 ? (totalProfit / totalStaked) * 100 : 0,
    winRate: completedBets.length > 0 ? (wins / completedBets.length) * 100 : 0,
    totalBets: completedBets.length,
    wins,
    losses,
    avgStake: completedBets.length > 0 ? totalStaked / completedBets.length : 0,
  };
};

const STARTING_BALANCE = 1000;

export const useBankrollStore = create<BankrollState>()((set, get) => ({
  bets: MOCK_BETS,
  stats: calculateStats(MOCK_BETS, STARTING_BALANCE),
  isLoading: false,
  
  addBet: (bet) => {
    set((state) => {
      const newBets = [bet, ...state.bets];
      return {
        bets: newBets,
        stats: calculateStats(newBets, state.stats.startingBalance),
      };
    });
  },
  
  updateBetResult: (id, result, profit) => {
    set((state) => {
      const newBets = state.bets.map(b =>
        b.id === id ? { ...b, result, profit } : b
      );
      return {
        bets: newBets,
        stats: calculateStats(newBets, state.stats.startingBalance),
      };
    });
  },
  
  deleteBet: (id) => {
    set((state) => {
      const newBets = state.bets.filter(b => b.id !== id);
      return {
        bets: newBets,
        stats: calculateStats(newBets, state.stats.startingBalance),
      };
    });
  },
  
  setStartingBalance: (amount) => {
    set((state) => ({
      stats: calculateStats(state.bets, amount),
    }));
  },
  
  recalculateStats: () => {
    set((state) => ({
      stats: calculateStats(state.bets, state.stats.startingBalance),
    }));
  },
}));
