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
interface Prediction {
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
}

interface StatCard {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendUp: boolean;
  icon: keyof typeof Ionicons.glyphMap;
  color: string;
}

// Mock Data
const MOCK_STATS: StatCard[] = [
  { id: '1', label: 'AI Accuracy', value: '68.5%', trend: '+2.3%', trendUp: true, icon: 'analytics', color: '#10B981' },
  { id: '2', label: 'Current Streak', value: '4 Wins', trend: 'Hot streak', trendUp: true, icon: 'flame', color: '#F59E0B' },
  { id: '3', label: 'Free Picks', value: '3 Left', trend: 'Resets tomorrow', trendUp: true, icon: 'gift', color: '#3B82F6' },
];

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
  },
];

const SPORTS = ['All', 'Soccer', 'NBA', 'NFL', 'MLB', 'NHL'];

// Components
const StatCardComponent = ({ stat }: { stat: StatCard }) => (
  <View className="bg-[#1A1F2E] rounded-xl p-4 mr-3 min-w-[120px] border border-white/5">
    <View className="flex-row items-center mb-2">
      <View
        className="w-8 h-8 rounded-lg items-center justify-center mr-2"
        style={{ backgroundColor: `${stat.color}20` }}
      >
        <Ionicons name={stat.icon} size={16} color={stat.color} />
      </View>
      <Text className="text-gray-400 text-xs">{stat.label}</Text>
    </View>
    <Text className="text-white text-xl font-bold">{stat.value}</Text>
    <Text className={`text-xs mt-1 ${stat.trendUp ? 'text-green-400' : 'text-red-400'}`}>
      {stat.trend}
    </Text>
  </View>
);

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

const PredictionCard = ({ prediction, onPress }: { prediction: Prediction; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    className="bg-[#1A1F2E] rounded-2xl p-4 mb-3 border border-white/5 active:scale-[0.98]"
  >
    <View className="flex-row justify-between items-center mb-3">
      <View className="flex-row items-center">
        <Text className="text-lg mr-1">{prediction.homeFlag}</Text>
        <Text className="text-gray-400 text-xs">{prediction.league}</Text>
      </View>
      <ConfidenceBadge level={prediction.confidence} value={prediction.confidenceValue} />
    </View>

    <View className="flex-row justify-between items-center mb-4">
      <View className="flex-1">
        <Text className="text-white text-base font-semibold">{prediction.homeTeam}</Text>
        <Text className="text-gray-500 text-xs mt-0.5">Home</Text>
      </View>
      <View className="px-3 py-1 bg-[#242B3D] rounded-lg mx-2">
        <Text className="text-gray-400 text-xs font-medium">VS</Text>
      </View>
      <View className="flex-1 items-end">
        <Text className="text-white text-base font-semibold">{prediction.awayTeam}</Text>
        <Text className="text-gray-500 text-xs mt-0.5">Away</Text>
      </View>
    </View>

    <View className="flex-row justify-between items-center pt-3 border-t border-white/5">
      <View>
        <Text className="text-gray-500 text-xs mb-1">Prediction</Text>
        <Text className="text-blue-400 font-semibold">{prediction.prediction}</Text>
      </View>
      <View className="items-center">
        <Text className="text-gray-500 text-xs mb-1">Odds</Text>
        <Text className="text-white font-bold">{prediction.odds}</Text>
      </View>
      <View className="items-end">
        <Text className="text-gray-500 text-xs mb-1">Kickoff</Text>
        <Text className="text-gray-300 text-sm">{prediction.kickoffTime}</Text>
      </View>
    </View>
  </Pressable>
);

// Empty State
const EmptyState = ({ onAction }: { onAction: () => void }) => (
  <View className="items-center justify-center py-12">
    <View className="w-16 h-16 rounded-full bg-[#1A1F2E] items-center justify-center mb-4">
      <Ionicons name="calendar-outline" size={28} color="#6B7280" />
    </View>
    <Text className="text-white text-lg font-semibold mb-2">No Predictions Today</Text>
    <Text className="text-gray-500 text-sm mb-6 text-center px-8">
      Check back tomorrow for new picks
    </Text>
    <Pressable
      onPress={onAction}
      className="bg-[#3B82F6] px-6 py-3 rounded-xl"
    >
      <Text className="text-white font-semibold">View Yesterday's Results</Text>
    </Pressable>
  </View>
);

// Loading Skeleton
const SkeletonCard = () => (
  <View className="bg-[#1A1F2E] rounded-2xl p-4 mb-3">
    <View className="flex-row justify-between mb-3">
      <View className="w-20 h-4 bg-gray-700 rounded" />
      <View className="w-12 h-6 bg-gray-700 rounded-lg" />
    </View>
    <View className="flex-row justify-between mb-4">
      <View className="w-24 h-5 bg-gray-700 rounded" />
      <View className="w-24 h-5 bg-gray-700 rounded" />
    </View>
    <View className="flex-row justify-between pt-3 border-t border-white/5">
      <View className="w-16 h-8 bg-gray-700 rounded" />
      <View className="w-12 h-8 bg-gray-700 rounded" />
      <View className="w-20 h-8 bg-gray-700 rounded" />
    </View>
  </View>
);

// Main Screen
export default function HomeScreen() {
  const router = useRouter();
  const [activeSport, setActiveSport] = useState('All');
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  if (hasError) {
    return (
      <SafeAreaView className="flex-1 bg-[#0A0F1A]">
        <View className="flex-1 items-center justify-center px-6">
          <Ionicons name="alert-circle" size={48} color="#EF4444" />
          <Text className="text-white text-xl font-semibold mt-4 mb-2">
            Couldn't Load Predictions
          </Text>
          <Text className="text-gray-500 text-center mb-6">
            Pull down to refresh or try again
          </Text>
          <Pressable
            onPress={() => setHasError(false)}
            className="bg-[#3B82F6] px-6 py-3 rounded-xl"
          >
            <Text className="text-white font-semibold">Try Again</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#0A0F1A]">
      {/* Header */}
      <View className="flex-row justify-between items-center px-4 py-3 border-b border-white/5">
        <View>
          <Text className="text-white text-xl font-bold">BetMetrics</Text>
          <Text className="text-gray-500 text-xs">Data-driven predictions</Text>
        </View>
        <Pressable className="w-10 h-10 rounded-full bg-[#1A1F2E] items-center justify-center relative">
          <Ionicons name="notifications-outline" size={22} color="#9CA3AF" />
          <View className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
        </Pressable>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#3B82F6" />
        }
      >
        {/* Stats Row */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 py-4"
          contentContainerStyle={{ paddingRight: 16 }}
        >
          {MOCK_STATS.map((stat) => (
            <StatCardComponent key={stat.id} stat={stat} />
          ))}
        </ScrollView>

        {/* Sport Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="px-4 mb-4"
          contentContainerStyle={{ paddingRight: 16 }}
        >
          {SPORTS.map((sport) => (
            <Pressable
              key={sport}
              onPress={() => setActiveSport(sport)}
              className={`px-4 py-2 rounded-full mr-2 ${
                activeSport === sport
                  ? 'bg-[#3B82F6]'
                  : 'bg-[#1A1F2E] border border-white/5'
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  activeSport === sport ? 'text-white' : 'text-gray-400'
                }`}
              >
                {sport}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Featured Predictions */}
        <View className="px-4">
          <View className="flex-row justify-between items-center mb-4">
            <View>
              <Text className="text-white text-lg font-semibold">Today's Top Picks</Text>
              <Text className="text-gray-500 text-xs mt-0.5">
                Highest confidence predictions
              </Text>
            </View>
            <Pressable onPress={() => router.push('/predictions')}>
              <Text className="text-blue-400 text-sm font-medium">View All</Text>
            </Pressable>
          </View>

          {isLoading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : MOCK_PREDICTIONS.length === 0 ? (
            <EmptyState onAction={() => {}} />
          ) : (
            MOCK_PREDICTIONS.map((prediction) => (
              <PredictionCard
                key={prediction.id}
                prediction={prediction}
                onPress={() => router.push(`/match-detail/${prediction.id}`)}
              />
            ))
          )}
        </View>

        {/* Recent Results */}
        <View className="px-4 mt-4">
          <Text className="text-white text-lg font-semibold mb-4">Recent Results</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[
              { result: 'W', profit: '+$45', match: 'Man City vs Liverpool' },
              { result: 'W', profit: '+$32', match: 'Celtics vs Lakers' },
              { result: 'L', profit: '-$20', match: 'Chiefs vs Bills' },
              { result: 'W', profit: '+$58', match: 'Real vs Barca' },
            ].map((item, index) => (
              <View
                key={index}
                className="bg-[#1A1F2E] rounded-xl p-3 mr-3 min-w-[140px] border border-white/5"
              >
                <View className="flex-row items-center mb-2">
                  <View
                    className={`w-6 h-6 rounded-full items-center justify-center mr-2 ${
                      item.result === 'W' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}
                  >
                    <Text
                      className={`text-xs font-bold ${
                        item.result === 'W' ? 'text-green-400' : 'text-red-400'
                      }`}
                    >
                      {item.result}
                    </Text>
                  </View>
                  <Text
                    className={`text-sm font-semibold ${
                      item.result === 'W' ? 'text-green-400' : 'text-red-400'
                    }`}
                  >
                    {item.profit}
                  </Text>
                </View>
                <Text className="text-gray-400 text-xs" numberOfLines={1}>
                  {item.match}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
