import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Types
interface Bet {
  id: string;
  match: string;
  prediction: string;
  stake: number;
  odds: number;
  result: 'win' | 'loss' | 'pending';
  profit: number;
  date: string;
}

interface BankrollStats {
  currentBalance: number;
  startingBalance: number;
  totalProfit: number;
  roi: number;
  winRate: number;
  totalBets: number;
  avgStake: number;
}

// Mock Data
const MOCK_STATS: BankrollStats = {
  currentBalance: 1245.5,
  startingBalance: 1000.0,
  totalProfit: 245.5,
  roi: 24.55,
  winRate: 62.5,
  totalBets: 16,
  avgStake: 45.0,
};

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

const TIME_PERIODS = ['7D', '30D', '90D', 'All'];

// Components
const StatPill = ({
  label,
  value,
  trend,
  positive,
}: {
  label: string;
  value: string;
  trend?: string;
  positive?: boolean;
}) => (
  <View className="bg-[#1A1F2E] rounded-xl p-3 flex-1 mx-1 border border-white/5">
    <Text className="text-gray-500 text-xs mb-1">{label}</Text>
    <Text className="text-white font-bold text-base">{value}</Text>
    {trend && (
      <Text className={`text-xs mt-0.5 ${positive ? 'text-green-400' : 'text-red-400'}`}>
        {trend}
      </Text>
    )}
  </View>
);

const BetCard = ({ bet, onPress }: { bet: Bet; onPress: () => void }) => {
  const resultColors = {
    win: { border: 'border-green-500', bg: 'bg-green-500/10', text: 'text-green-400' },
    loss: { border: 'border-red-500', bg: 'bg-red-500/10', text: 'text-red-400' },
    pending: { border: 'border-gray-500', bg: 'bg-gray-500/10', text: 'text-gray-400' },
  };
  const colors = resultColors[bet.result];

  return (
    <Pressable
      onPress={onPress}
      className={`bg-[#1A1F2E] rounded-xl p-4 mb-3 border-l-4 ${colors.border} active:scale-[0.98]`}
    >
      <View className="flex-row justify-between items-start mb-2">
        <View className="flex-1">
          <Text className="text-white font-semibold" numberOfLines={1}>{bet.match}</Text>
          <Text className="text-blue-400 text-sm mt-0.5">{bet.prediction}</Text>
        </View>
        <View className={`${colors.bg} px-2 py-1 rounded-lg`}>
          <Text className={`${colors.text} text-xs font-semibold uppercase`}>{bet.result}</Text>
        </View>
      </View>

      <View className="flex-row justify-between items-center pt-2 border-t border-white/5">
        <View className="flex-row">
          <View className="mr-4">
            <Text className="text-gray-500 text-xs">Stake</Text>
            <Text className="text-gray-300">${bet.stake}</Text>
          </View>
          <View>
            <Text className="text-gray-500 text-xs">Odds</Text>
            <Text className="text-gray-300">{bet.odds}</Text>
          </View>
        </View>

        <View className="items-end">
          <Text className="text-gray-500 text-xs">{bet.date}</Text>
          <Text
            className={`font-semibold ${bet.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}
          >
            {bet.profit > 0 ? '+' : ''}
            {bet.profit > 0 ? `$${bet.profit.toFixed(2)}` : `$${Math.abs(bet.profit).toFixed(2)}`}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const EmptyState = ({ onAdd }: { onAdd: () => void }) => (
  <View className="items-center justify-center py-12 px-6">
    <View className="w-20 h-20 rounded-full bg-[#1A1F2E] items-center justify-center mb-4">
      <Ionicons name="wallet-outline" size={36} color="#6B7280" />
    </View>
    <Text className="text-white text-xl font-semibold mb-2">Start Tracking Your Bets</Text>
    <Text className="text-gray-500 text-sm mb-8 text-center">
      Add your first bet to see your bankroll grow and track your performance over time.
    </Text>
    <Pressable onPress={onAdd} className="bg-[#3B82F6] px-8 py-4 rounded-xl">
      <Text className="text-white font-semibold text-base">Add Your First Bet</Text>
    </Pressable>
  </View>
);

// Simple Chart Component
const SimpleChart = () => {
  const dataPoints = [40, 55, 45, 70, 60, 85, 75, 90, 80, 100];
  const max = Math.max(...dataPoints);

  return (
    <View className="h-32 flex-row items-end justify-between px-2">
      {dataPoints.map((point, index) => {
        const height = (point / max) * 100;
        return (
          <View
            key={index}
            className="w-3 bg-blue-500/30 rounded-t-sm"
            style={{ height: `${height}%` }}
          >
            <View
              className="w-full bg-blue-500 rounded-t-sm"
              style={{ height: `${(point / max) * 40}%`, marginTop: 'auto' }}
            />
          </View>
        );
      })}
    </View>
  );
};

// Loading Skeleton
const SkeletonStats = () => (
  <View className="bg-[#1A1F2E] rounded-2xl p-4 mb-4">
    <View className="w-32 h-6 bg-gray-700 rounded mb-4" />
    <View className="w-48 h-10 bg-gray-700 rounded mb-2" />
    <View className="w-24 h-4 bg-gray-700 rounded" />
  </View>
);

const SkeletonBet = () => (
  <View className="bg-[#1A1F2E] rounded-xl p-4 mb-3">
    <View className="flex-row justify-between mb-2">
      <View className="w-32 h-5 bg-gray-700 rounded" />
      <View className="w-16 h-5 bg-gray-700 rounded" />
    </View>
    <View className="w-24 h-4 bg-gray-700 rounded mb-3" />
    <View className="flex-row justify-between">
      <View className="w-12 h-4 bg-gray-700 rounded" />
      <View className="w-16 h-4 bg-gray-700 rounded" />
    </View>
  </View>
);

export default function BankrollScreen() {
  const router = useRouter();
  const [activePeriod, setActivePeriod] = useState('30D');
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const profitColor = MOCK_STATS.totalProfit >= 0 ? 'text-green-400' : 'text-red-400';
  const profitPrefix = MOCK_STATS.totalProfit >= 0 ? '+' : '';

  return (
    <SafeAreaView className="flex-1 bg-[#0A0F1A]">
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-white/5"
      >
        <Text className="text-white text-xl font-bold">Bankroll</Text>
        <Pressable onPress={() => router.push('/bankroll-settings')}>
          <Ionicons name="settings-outline" size={24} color="#9CA3AF" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3B82F6" />
        }
      >
        {isLoading ? (
          <View className="px-4 pt-4">
            <SkeletonStats />
            <SkeletonBet />
            <SkeletonBet />
          </View>
        ) : (
          <>
            {/* Bankroll Summary Card */}
            <View className="mx-4 mt-4 bg-[#1A1F2E] rounded-2xl p-5 border border-white/5">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-gray-400 font-medium">Current Balance</Text>
                <View className="flex-row bg-[#242B3D] rounded-lg p-1">
                  {TIME_PERIODS.map((period) => (
                    <Pressable
                      key={period}
                      onPress={() => setActivePeriod(period)}
                      className={`px-3 py-1 rounded-md ${
                        activePeriod === period ? 'bg-[#3B82F6]' : ''
                      }`}
                    >
                      <Text
                        className={`text-xs font-semibold ${
                          activePeriod === period ? 'text-white' : 'text-gray-400'
                        }`}
                      >
                        {period}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              </View>

              <View className="mb-4">
                <Text className="text-white text-4xl font-bold">
                  ${MOCK_STATS.currentBalance.toFixed(2)}
                </Text>
                <View className="flex-row items-center mt-1">
                  <Text className={`text-lg font-semibold ${profitColor}`}>
                    {profitPrefix}${MOCK_STATS.totalProfit.toFixed(2)}
                  </Text>
                  <Text className="text-gray-500 ml-2">({MOCK_STATS.roi}% ROI)</Text>
                </View>
              </View>

              {/* Simple Chart */}
              <SimpleChart />
            </View>

            {/* Quick Stats */}
            <View className="flex-row px-3 py-4">
              <StatPill
                label="Win Rate"
                value={`${MOCK_STATS.winRate}%`}
                trend="8-5 record"
                positive={true}
              />
              <StatPill label="Total Bets" value={MOCK_STATS.totalBets.toString()} />
              <StatPill label="Avg Stake" value={`$${MOCK_STATS.avgStake}`} />
            </View>

            {/* Recent Bets */}
            <View className="px-4">
              <View className="flex-row justify-between items-center mb-4">
                <Text className="text-white font-semibold">Recent Bets</Text>
                <Pressable>
                  <Text className="text-blue-400 text-sm">View All</Text>
                </Pressable>
              </View>

              {MOCK_BETS.length === 0 ? (
                <EmptyState onAdd={() => router.push('/add-bet')} />
              ) : (
                MOCK_BETS.map((bet) => (
                  <BetCard
                    key={bet.id}
                    bet={bet}
                    onPress={() => router.push(`/bet-detail/${bet.id}`)}
                  />
                ))
              )}
            </View>
          </>
        )}
      </ScrollView>

      {/* FAB */}
      <Pressable
        onPress={() => router.push('/add-bet')}
        className="absolute bottom-24 right-4 w-14 h-14 bg-[#3B82F6] rounded-full items-center justify-center shadow-lg"
        style={{
          shadowColor: '#3B82F6',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.4,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <Ionicons name="add" size={28} color="white" />
      </Pressable>
    </SafeAreaView>
  );
}
