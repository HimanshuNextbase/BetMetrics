import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  TextInput,
  RefreshControl,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// Types
interface Prediction {
  id: string;
  homeTeam: string;
  awayTeam: string;
  prediction: string;
  confidence: 'high' | 'medium' | 'low';
  confidenceValue: number;
  odds: number;
  sport: string;
  league: string;
  kickoffTime: string;
  explanation: string;
}

// Mock Data
const MOCK_PREDICTIONS: Prediction[] = [
  {
    id: '1',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    prediction: 'Arsenal Win',
    confidence: 'high',
    confidenceValue: 78,
    odds: 1.85,
    sport: 'Soccer',
    league: 'Premier League',
    kickoffTime: 'Today, 3:00 PM',
    explanation: 'Arsenal strong home form, Chelsea injuries',
  },
  {
    id: '2',
    homeTeam: 'Lakers',
    awayTeam: 'Warriors',
    prediction: 'Over 225.5',
    confidence: 'medium',
    confidenceValue: 65,
    odds: 1.95,
    sport: 'Basketball',
    league: 'NBA',
    kickoffTime: 'Today, 7:30 PM',
    explanation: 'High pace matchup, recent offensive trends',
  },
  {
    id: '3',
    homeTeam: 'Chiefs',
    awayTeam: 'Ravens',
    prediction: 'Chiefs -3.5',
    confidence: 'high',
    confidenceValue: 72,
    odds: 1.91,
    sport: 'Football',
    league: 'NFL',
    kickoffTime: 'Tomorrow, 8:15 PM',
    explanation: 'Mahomes at home, Ravens defensive injuries',
  },
  {
    id: '4',
    homeTeam: 'Yankees',
    awayTeam: 'Red Sox',
    prediction: 'Yankees ML',
    confidence: 'medium',
    confidenceValue: 62,
    odds: 1.75,
    sport: 'Baseball',
    league: 'MLB',
    kickoffTime: 'Tomorrow, 1:05 PM',
    explanation: 'Strong pitching matchup favors Yankees',
  },
  {
    id: '5',
    homeTeam: 'Oilers',
    awayTeam: 'Maple Leafs',
    prediction: 'Over 6.5',
    confidence: 'low',
    confidenceValue: 55,
    odds: 2.10,
    sport: 'Hockey',
    league: 'NHL',
    kickoffTime: 'Tomorrow, 7:00 PM',
    explanation: 'Both teams high scoring recently',
  },
];

const FILTERS = ['Sport', 'League', 'Confidence', 'Time'];

// Components
const ConfidenceBadge = ({ level, value }: { level: string; value: number }) => {
  const colors = {
    high: { bg: 'bg-green-500/15', text: 'text-green-400', dot: 'bg-green-400' },
    medium: { bg: 'bg-amber-500/15', text: 'text-amber-400', dot: 'bg-amber-400' },
    low: { bg: 'bg-red-500/15', text: 'text-red-400', dot: 'bg-red-400' },
  };
  const color = colors[level as keyof typeof colors];

  return (
    <View className={`${color.bg} px-2 py-1 rounded-lg flex-row items-center`}>
      <View className={`w-1.5 h-1.5 rounded-full ${color.dot} mr-1.5`} />
      <Text className={`${color.text} text-xs font-semibold`}>{value}%</Text>
    </View>
  );
};

const ConfidenceMeter = () => {
  const highCount = MOCK_PREDICTIONS.filter((p) => p.confidence === 'high').length;
  const mediumCount = MOCK_PREDICTIONS.filter((p) => p.confidence === 'medium').length;
  const lowCount = MOCK_PREDICTIONS.filter((p) => p.confidence === 'low').length;
  const total = MOCK_PREDICTIONS.length;

  return (
    <View className="bg-[#1A1F2E] rounded-2xl p-4 mx-4 mb-4 border border-white/5">
      <Text className="text-white font-semibold mb-3">Confidence Breakdown</Text>
      
      <View className="flex-row h-2 rounded-full overflow-hidden mb-3">
        <View
          className="bg-green-500"
          style={{ width: `${(highCount / total) * 100}%` }}
        />
        <View
          className="bg-amber-500"
          style={{ width: `${(mediumCount / total) * 100}%` }}
        />
        <View
          className="bg-red-500"
          style={{ width: `${(lowCount / total) * 100}%` }}
        />
      </View>

      <View className="flex-row justify-between">
        <View className="flex-row items-center">
          <View className="w-2 h-2 rounded-full bg-green-500 mr-1.5" />
          <Text className="text-gray-400 text-xs">High ({highCount})</Text>
        </View>
        <View className="flex-row items-center">
          <View className="w-2 h-2 rounded-full bg-amber-500 mr-1.5" />
          <Text className="text-gray-400 text-xs">Medium ({mediumCount})</Text>
        </View>
        <View className="flex-row items-center">
          <View className="w-2 h-2 rounded-full bg-red-500 mr-1.5" />
          <Text className="text-gray-400 text-xs">Low ({lowCount})</Text>
        </View>
      </View>
    </View>
  );
};

const PredictionCard = ({ prediction, onPress }: { prediction: Prediction; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    className="bg-[#1A1F2E] rounded-2xl p-4 mb-3 border border-white/5 active:scale-[0.98]"
  >
    <View className="flex-row justify-between items-center mb-3">
      <View className="flex-row items-center">
        <Text className="text-gray-400 text-xs">{prediction.sport} • {prediction.league}</Text>
      </View>
      <ConfidenceBadge level={prediction.confidence} value={prediction.confidenceValue} />
    </View>

    <View className="flex-row justify-between items-center mb-3">
      <Text className="text-white text-lg font-semibold flex-1">{prediction.homeTeam}</Text>
      <Text className="text-gray-500 mx-2">vs</Text>
      <Text className="text-white text-lg font-semibold flex-1 text-right">{prediction.awayTeam}</Text>
    </View>

    <View className="bg-[#242B3D] rounded-lg p-3 mb-3">
      <Text className="text-gray-500 text-xs mb-1">AI Prediction</Text>
      <Text className="text-blue-400 font-semibold">{prediction.prediction}</Text>
      <Text className="text-gray-500 text-xs mt-1">{prediction.explanation}</Text>
    </View>

    <View className="flex-row justify-between items-center">
      <View className="flex-row items-center">
        <Ionicons name="time-outline" size={14} color="#6B7280" />
        <Text className="text-gray-400 text-xs ml-1">{prediction.kickoffTime}</Text>
      </View>
      <View className="flex-row items-center">
        <Text className="text-gray-500 text-xs mr-2">Odds</Text>
        <Text className="text-white font-bold">{prediction.odds}</Text>
      </View>
    </View>
  </Pressable>
);

// Empty State
const EmptyState = ({ onClear }: { onClear: () => void }) => (
  <View className="items-center justify-center py-12 px-6">
    <View className="w-16 h-16 rounded-full bg-[#1A1F2E] items-center justify-center mb-4">
      <Ionicons name="search-outline" size={28} color="#6B7280" />
    </View>
    <Text className="text-white text-lg font-semibold mb-2">No Matches Found</Text>
    <Text className="text-gray-500 text-sm mb-6 text-center">
      Try adjusting your filters or search terms
    </Text>
    <Pressable onPress={onClear} className="bg-[#3B82F6] px-6 py-3 rounded-xl">
      <Text className="text-white font-semibold">Clear Filters</Text>
    </Pressable>
  </View>
);

// Loading Skeleton
const SkeletonCard = () => (
  <View className="bg-[#1A1F2E] rounded-2xl p-4 mb-3">
    <View className="flex-row justify-between mb-3">
      <View className="w-24 h-4 bg-gray-700 rounded" />
      <View className="w-12 h-6 bg-gray-700 rounded-lg" />
    </View>
    <View className="flex-row justify-between mb-3">
      <View className="w-28 h-6 bg-gray-700 rounded" />
      <View className="w-28 h-6 bg-gray-700 rounded" />
    </View>
    <View className="h-16 bg-gray-700 rounded-lg mb-3" />
    <View className="flex-row justify-between">
      <View className="w-20 h-4 bg-gray-700 rounded" />
      <View className="w-12 h-4 bg-gray-700 rounded" />
    </View>
  </View>
);

export default function PredictionsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const filteredPredictions = MOCK_PREDICTIONS.filter(
    (p) =>
      p.homeTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.awayTeam.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.league.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-[#0A0F1A]">
      {/* Header */}
      <View className="px-4 py-3 border-b border-white/5">
        <Text className="text-white text-xl font-bold">Predictions</Text>
      </View>

      {/* Search Bar */}
      <View className="px-4 py-3">
        <View className="flex-row items-center bg-[#1A1F2E] rounded-xl px-4 py-3 border border-white/5"
        >
          <Ionicons name="search" size={20} color="#6B7280" />
          <TextInput
            className="flex-1 text-white ml-3 text-base"
            placeholder="Search teams, leagues..."
            placeholderTextColor="#6B7280"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable onPress={() => setSearchQuery('')}>
              <Ionicons name="close-circle" size={20} color="#6B7280" />
            </Pressable>
          )}
        </View>
      </View>

      {/* Confidence Meter */}
      <ConfidenceMeter />

      {/* Filter Chips */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-4 mb-4"
        contentContainerStyle={{ paddingRight: 16 }}
      >
        {FILTERS.map((filter) => (
          <Pressable
            key={filter}
            className="flex-row items-center bg-[#1A1F2E] border border-white/5 px-4 py-2 rounded-full mr-2"
          >
            <Text className="text-gray-400 text-sm mr-1">{filter}</Text>
            <Ionicons name="chevron-down" size={14} color="#6B7280" />
          </Pressable>
        ))}
      </ScrollView>

      {/* Predictions List */}
      <ScrollView
        className="flex-1 px-4"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3B82F6" />
        }
      >
        <Text className="text-white font-semibold mb-3">All Predictions ({filteredPredictions.length})</Text>

        {isLoading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : filteredPredictions.length === 0 ? (
          <EmptyState onClear={() => setSearchQuery('')} />
        ) : (
          filteredPredictions.map((prediction) => (
            <PredictionCard
              key={prediction.id}
              prediction={prediction}
              onPress={() => router.push(`/match-detail/${prediction.id}`)}
            />
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
