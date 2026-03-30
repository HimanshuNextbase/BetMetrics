import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Types
interface OddsMatch {
  id: string;
  homeTeam: string;
  awayTeam: string;
  league: string;
  kickoffTime: string;
  odds: {
    home: { value: number; bookmaker: string };
    draw: { value: number; bookmaker: string };
    away: { value: number; bookmaker: string };
  };
  bestValue: string;
}

// Mock Data
const BOOKMAKERS = ['All', 'DraftKings', 'FanDuel', 'BetMGM', 'Bet365', 'Caesars'];

const MOCK_ODDS: OddsMatch[] = [
  {
    id: '1',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    league: 'Premier League',
    kickoffTime: 'Today, 3:00 PM',
    odds: {
      home: { value: 1.85, bookmaker: 'DraftKings' },
      draw: { value: 3.4, bookmaker: 'FanDuel' },
      away: { value: 4.2, bookmaker: 'BetMGM' },
    },
    bestValue: 'home',
  },
  {
    id: '2',
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    league: 'NBA',
    kickoffTime: 'Today, 7:30 PM',
    odds: {
      home: { value: 2.1, bookmaker: 'FanDuel' },
      draw: { value: 0, bookmaker: '' },
      away: { value: 1.75, bookmaker: 'DraftKings' },
    },
    bestValue: 'away',
  },
  {
    id: '3',
    homeTeam: 'Chiefs',
    awayTeam: 'Ravens',
    league: 'NFL',
    kickoffTime: 'Tomorrow, 8:15 PM',
    odds: {
      home: { value: 1.65, bookmaker: 'Bet365' },
      draw: { value: 0, bookmaker: '' },
      away: { value: 2.25, bookmaker: 'Caesars' },
    },
    bestValue: 'home',
  },
  {
    id: '4',
    homeTeam: 'Yankees',
    awayTeam: 'Red Sox',
    league: 'MLB',
    kickoffTime: 'Tomorrow, 1:05 PM',
    odds: {
      home: { value: 1.55, bookmaker: 'DraftKings' },
      draw: { value: 0, bookmaker: '' },
      away: { value: 2.45, bookmaker: 'FanDuel' },
    },
    bestValue: 'home',
  },
];

// Components
const BookmakerChip = ({
  name,
  isActive,
  onPress,
}: {
  name: string;
  isActive: boolean;
  onPress: () => void;
}) => (
  <Pressable
    onPress={onPress}
    className={`px-4 py-2 rounded-full mr-2 ${
      isActive ? 'bg-[#3B82F6]' : 'bg-[#1A1F2E] border border-white/5'
    }`}
  >
    <Text className={`text-sm font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>
      {name}
    </Text>
  </Pressable>
);

const BestValueCard = () => (
  <View className="bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-2xl p-4 mx-4 mb-4 border border-amber-500/20">
    <View className="flex-row items-center mb-3">
      <View className="w-8 h-8 rounded-full bg-amber-500/20 items-center justify-center mr-2">
        <Ionicons name="star" size={16} color="#F59E0B" />
      </View>
      <Text className="text-amber-400 font-semibold">Best Value Picks</Text>
    </View>

    <View className="flex-row justify-between items-center">
      <View>
        <Text className="text-white font-semibold">Arsenal vs Chelsea</Text>
        <Text className="text-gray-400 text-xs">Best odds: Arsenal Win @ 1.85</Text>
      </View>
      <View className="items-end">
        <View className="bg-amber-500/20 px-2 py-1 rounded-lg">
          <Text className="text-amber-400 text-xs font-semibold">+12% Value</Text>
        </View>
      </View>
    </View>
  </View>
);

const OddsCell = ({
  label,
  odds,
  isBest,
}: {
  label: string;
  odds: { value: number; bookmaker: string };
  isBest: boolean;
}) => (
  <View className="items-center flex-1">
    <Text className="text-gray-500 text-xs mb-1">{label}</Text>
    <View
      className={`px-3 py-2 rounded-lg ${isBest ? 'bg-green-500/20' : 'bg-[#242B3D]'}`}
    >
      <Text className={`font-bold ${isBest ? 'text-green-400' : 'text-white'}`}>
        {odds.value > 0 ? odds.value.toFixed(2) : '—'}
      </Text>
    </View>
    {odds.value > 0 && (
      <Text className="text-gray-500 text-xs mt-1">{odds.bookmaker}</Text>
    )}
  </View>
);

const OddsMatchCard = ({ match, onPress }: { match: OddsMatch; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    className="bg-[#1A1F2E] rounded-2xl p-4 mb-3 border border-white/5 active:scale-[0.98]"
  >
    <View className="flex-row justify-between items-center mb-3">
      <Text className="text-gray-400 text-xs">{match.league}</Text>
      <View className="flex-row items-center">
        <Ionicons name="time-outline" size={12} color="#6B7280" />
        <Text className="text-gray-500 text-xs ml-1">{match.kickoffTime}</Text>
      </View>
    </View>

    <View className="flex-row justify-between items-center mb-4">
      <Text className="text-white font-semibold flex-1">{match.homeTeam}</Text>
      <Text className="text-gray-500 mx-2">vs</Text>
      <Text className="text-white font-semibold flex-1 text-right">{match.awayTeam}</Text>
    </View>

    <View className="flex-row justify-between items-center">
      <OddsCell label="Home" odds={match.odds.home} isBest={match.bestValue === 'home'} />
      {match.odds.draw.value > 0 && (
        <OddsCell label="Draw" odds={match.odds.draw} isBest={match.bestValue === 'draw'} />
      )}
      <OddsCell label="Away" odds={match.odds.away} isBest={match.bestValue === 'away'} />
    </View>
  </Pressable>
);

// Empty State
const EmptyState = ({ onRefresh }: { onRefresh: () => void }) => (
  <View className="items-center justify-center py-12 px-6">
    <View className="w-16 h-16 rounded-full bg-[#1A1F2E] items-center justify-center mb-4">
      <Ionicons name="sync-outline" size={28} color="#6B7280" />
    </View>
    <Text className="text-white text-lg font-semibold mb-2">No Odds Available</Text>
    <Text className="text-gray-500 text-sm mb-6 text-center">
      Odds update throughout the day. Check back soon.
    </Text>
    <Pressable onPress={onRefresh} className="bg-[#3B82F6] px-6 py-3 rounded-xl">
      <Text className="text-white font-semibold">Refresh</Text>
    </Pressable>
  </View>
);

// Loading Skeleton
const SkeletonCard = () => (
  <View className="bg-[#1A1F2E] rounded-2xl p-4 mb-3">
    <View className="flex-row justify-between mb-3">
      <View className="w-20 h-4 bg-gray-700 rounded" />
      <View className="w-16 h-4 bg-gray-700 rounded" />
    </View>
    <View className="flex-row justify-between mb-4">
      <View className="w-24 h-5 bg-gray-700 rounded" />
      <View className="w-24 h-5 bg-gray-700 rounded" />
    </View>
    <View className="flex-row justify-between">
      <View className="w-16 h-10 bg-gray-700 rounded-lg" />
      <View className="w-16 h-10 bg-gray-700 rounded-lg" />
      <View className="w-16 h-10 bg-gray-700 rounded-lg" />
    </View>
  </View>
);

export default function OddsScreen() {
  const router = useRouter();
  const [activeBookmaker, setActiveBookmaker] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <SafeAreaView className="flex-1 bg-[#0A0F1A]">
      {/* Header */}
      <View className="px-4 py-3 border-b border-white/5">
        <View className="flex-row justify-between items-center">
          <Text className="text-white text-xl font-bold">Live Odds</Text>
          <Text className="text-gray-500 text-xs">Updated 2 min ago</Text>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3B82F6" />
        }
      >
        {/* Bookmaker Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 py-4"
          contentContainerStyle={{ paddingRight: 16 }}
        >
          {BOOKMAKERS.map((bookmaker) => (
            <BookmakerChip
              key={bookmaker}
              name={bookmaker}
              isActive={activeBookmaker === bookmaker}
              onPress={() => setActiveBookmaker(bookmaker)}
            />
          ))}
        </ScrollView>

        {/* Best Value Section */}
        <BestValueCard />

        {/* Odds List */}
        <View className="px-4">
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-white font-semibold">All Matches</Text>
            <Pressable>
              <Text className="text-blue-400 text-sm">Filter</Text>
            </Pressable>
          </View>

          {isLoading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : MOCK_ODDS.length === 0 ? (
            <EmptyState onRefresh={onRefresh} />
          ) : (
            MOCK_ODDS.map((match) => (
              <OddsMatchCard
                key={match.id}
                match={match}
                onPress={() => router.push(`/odds-comparison/${match.id}`)}
              />
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
