import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Pressable, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useState, useCallback } from 'react';

// Mock Data
const MOCK_STATS = [
  { id: '1', label: 'AI Accuracy', value: '68.5%', trend: '+2.3%', trendUp: true, icon: 'analytics', color: '#10B981' },
  { id: '2', label: 'Current Streak', value: '4 Wins', trend: 'Hot streak', trendUp: true, icon: 'flame', color: '#F59E0B' },
  { id: '3', label: 'Free Picks', value: '3 Left', trend: 'Resets tomorrow', trendUp: true, icon: 'gift', color: '#3B82F6' },
];

const MOCK_PREDICTIONS = [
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

const COLORS = {
  background: '#0A0F1A',
  surface: '#1A1F2E',
  surfaceLight: '#242B3D',
  primary: '#3B82F6',
  text: '#FFFFFF',
  textMuted: '#9CA3AF',
  textSecondary: '#6B7280',
  success: '#10B981',
  warning: '#F59E0B',
  danger: '#EF4444',
  border: 'rgba(255,255,255,0.05)',
};

// Components
const StatCard = ({ stat }) => (
  <View style={styles.statCard}>
    <View style={styles.statHeader}>
      <View style={[styles.statIconContainer, { backgroundColor: stat.color + '20' }]}>
        <Ionicons name={stat.icon} size={16} color={stat.color} />
      </View>
      <Text style={styles.statLabel}>{stat.label}</Text>
    </View>
    <Text style={styles.statValue}>{stat.value}</Text>
    <Text style={[styles.statTrend, { color: stat.trendUp ? COLORS.success : COLORS.danger }]}>
      {stat.trend}
    </Text>
  </View>
);

const ConfidenceBadge = ({ level, value }) => {
  const colors = {
    high: { bg: 'rgba(16,185,129,0.15)', text: '#10B981' },
    medium: { bg: 'rgba(245,158,11,0.15)', text: '#F59E0B' },
    low: { bg: 'rgba(239,68,68,0.15)', text: '#EF4444' },
  };
  const color = colors[level] || colors.medium;

  return (
    <View style={[styles.confidenceBadge, { backgroundColor: color.bg }]}>
      <View style={[styles.confidenceDot, { backgroundColor: color.text }]} />
      <Text style={[styles.confidenceText, { color: color.text }]}>{value}%</Text>
    </View>
  );
};

const PredictionCard = ({ prediction, onPress }) => (
  <Pressable onPress={onPress} style={styles.predictionCard}>
    <View style={styles.predictionHeader}>
      <View style={styles.leagueContainer}>
        <Text style={styles.flag}>{prediction.homeFlag}</Text>
        <Text style={styles.league}>{prediction.league}</Text>
      </View>
      <ConfidenceBadge level={prediction.confidence} value={prediction.confidenceValue} />
    </View>

    <View style={styles.teamsContainer}>
      <View style={styles.teamColumn}>
        <Text style={styles.teamName}>{prediction.homeTeam}</Text>
        <Text style={styles.teamLabel}>Home</Text>
      </View>
      <View style={styles.vsBadge}>
        <Text style={styles.vsText}>VS</Text>
      </View>
      <View style={[styles.teamColumn, styles.teamColumnEnd]}>
        <Text style={styles.teamName}>{prediction.awayTeam}</Text>
        <Text style={styles.teamLabel}>Away</Text>
      </View>
    </View>

    <View style={styles.predictionFooter}>
      <View>
        <Text style={styles.footerLabel}>Prediction</Text>
        <Text style={styles.footerValuePrimary}>{prediction.prediction}</Text>
      </View>
      <View style={styles.footerCenter}>
        <Text style={styles.footerLabel}>Odds</Text>
        <Text style={styles.footerValue}>{prediction.odds}</Text>
      </View>
      <View style={styles.footerEnd}>
        <Text style={styles.footerLabel}>Kickoff</Text>
        <Text style={styles.footerValueSecondary}>{prediction.kickoffTime}</Text>
      </View>
    </View>
  </Pressable>
);

const SportFilter = ({ activeSport, onSelect }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
    {SPORTS.map((sport) => (
      <Pressable
        key={sport}
        onPress={() => onSelect(sport)}
        style={[
          styles.filterButton,
          activeSport === sport && styles.filterButtonActive,
        ]}
      >
        <Text style={[styles.filterText, activeSport === sport && styles.filterTextActive]}>
          {sport}
        </Text>
      </Pressable>
    ))}
  </ScrollView>
);

// Main App
export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeSport, setActiveSport] = useState('All');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  }, []);

  const renderHomeScreen = () => (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={COLORS.primary} />}
    >
      {/* Stats Row */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.statsContainer}>
        {MOCK_STATS.map((stat) => (
          <StatCard key={stat.id} stat={stat} />
        ))}
      </ScrollView>

      {/* Sport Filter */}
      <SportFilter activeSport={activeSport} onSelect={setActiveSport} />

      {/* Predictions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Today's Top Picks</Text>
            <Text style={styles.sectionSubtitle}>Highest confidence predictions</Text>
          </View>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        {MOCK_PREDICTIONS.map((prediction) => (
          <PredictionCard
            key={prediction.id}
            prediction={prediction}
            onPress={() => console.log('Pressed:', prediction.id)}
          />
        ))}
      </View>

      {/* Recent Results */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Results</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.resultsContainer}>
          {[
            { result: 'W', profit: '+$45', match: 'Man City vs Liverpool' },
            { result: 'W', profit: '+$32', match: 'Celtics vs Lakers' },
            { result: 'L', profit: '-$20', match: 'Chiefs vs Bills' },
            { result: 'W', profit: '+$58', match: 'Real vs Barca' },
          ].map((item, index) => (
            <View key={index} style={styles.resultCard}>
              <View style={styles.resultRow}>
                <View style={[styles.resultBadge, { backgroundColor: item.result === 'W' ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.2)' }]}>
                  <Text style={[styles.resultLetter, { color: item.result === 'W' ? COLORS.success : COLORS.danger }]}>
                    {item.result}
                  </Text>
                </View>
                <Text style={[styles.profitText, { color: item.result === 'W' ? COLORS.success : COLORS.danger }]}>
                  {item.profit}
                </Text>
              </View>
              <Text style={styles.matchText} numberOfLines={1}>{item.match}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );

  const renderBankrollScreen = () => (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.bankrollHeader}>
        <Text style={styles.bankrollTitle}>Bankroll</Text>
        <Text style={styles.bankrollAmount}>$1,250.00</Text>
        <Text style={styles.bankrollChange}>+$125.00 (10.0%) this week</Text>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statBox}>
          <Text style={styles.statBoxLabel}>Total Bets</Text>
          <Text style={styles.statBoxValue}>24</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statBoxLabel}>Win Rate</Text>
          <Text style={styles.statBoxValue}>68.5%</Text>
        </View>
      </View>
    </ScrollView>
  );

  const renderProfileScreen = () => (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={40} color={COLORS.textMuted} />
        </View>
        <Text style={styles.profileName}>Guest User</Text>
        <Text style={styles.profileEmail}>Sign in to track your bets</Text>
      </View>
    </ScrollView>
  );

  const renderScreen = () => {
    switch (activeTab) {
      case 'home': return renderHomeScreen();
      case 'bankroll': return renderBankrollScreen();
      case 'profile': return renderProfileScreen();
      default: return renderHomeScreen();
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>BetMetrics</Text>
          <Text style={styles.headerSubtitle}>Data-driven predictions</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Ionicons name="notifications-outline" size={22} color={COLORS.textMuted} />
          <View style={styles.notificationDot} />
        </TouchableOpacity>
      </View>

      {/* Main Content */}
      {renderScreen()}

      {/* Tab Bar */}
      <View style={styles.tabBar}>
        {[
          { key: 'home', icon: 'home', label: 'Home' },
          { key: 'odds', icon: 'trending-up', label: 'Odds' },
          { key: 'add', icon: 'add-circle', label: '', isCenter: true },
          { key: 'bankroll', icon: 'wallet', label: 'Bankroll' },
          { key: 'profile', icon: 'person', label: 'Profile' },
        ].map((tab) => (
          <TouchableOpacity
            key={tab.key}
            onPress={() => setActiveTab(tab.key)}
            style={[styles.tabButton, tab.isCenter && styles.tabButtonCenter]}
          >
            <Ionicons
              name={tab.icon}
              size={tab.isCenter ? 32 : 24}
              color={activeTab === tab.key || tab.isCenter ? COLORS.primary : COLORS.textMuted}
            />
            {!tab.isCenter && (
              <Text style={[styles.tabLabel, activeTab === tab.key && styles.tabLabelActive]}>
                {tab.label}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerTitle: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.danger,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  statsContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  statCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    marginRight: 12,
    minWidth: 120,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  statValue: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  statTrend: {
    fontSize: 12,
    marginTop: 4,
  },
  filterContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterButtonActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.textMuted,
    fontSize: 14,
    fontWeight: '500',
  },
  filterTextActive: {
    color: COLORS.text,
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '600',
  },
  sectionSubtitle: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  viewAll: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: '500',
  },
  predictionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  predictionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  leagueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flag: {
    fontSize: 16,
    marginRight: 4,
  },
  league: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  confidenceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  confidenceDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 6,
  },
  confidenceText: {
    fontSize: 12,
    fontWeight: '600',
  },
  teamsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  teamColumn: {
    flex: 1,
  },
  teamColumnEnd: {
    alignItems: 'flex-end',
  },
  teamName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '600',
  },
  teamLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  vsBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  vsText: {
    color: COLORS.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  predictionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  footerLabel: {
    color: COLORS.textSecondary,
    fontSize: 12,
    marginBottom: 4,
  },
  footerValue: {
    color: COLORS.text,
    fontWeight: 'bold',
  },
  footerValuePrimary: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  footerValueSecondary: {
    color: COLORS.textMuted,
    fontSize: 14,
  },
  footerCenter: {
    alignItems: 'center',
  },
  footerEnd: {
    alignItems: 'flex-end',
  },
  resultsContainer: {
    marginTop: 12,
  },
  resultCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 12,
    marginRight: 12,
    minWidth: 140,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  resultRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  resultBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  resultLetter: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  profitText: {
    fontSize: 14,
    fontWeight: '600',
  },
  matchText: {
    color: COLORS.textMuted,
    fontSize: 12,
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: 8,
    paddingTop: 8,
    height: 64,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButtonCenter: {
    marginTop: -20,
  },
  tabLabel: {
    color: COLORS.textMuted,
    fontSize: 11,
    marginTop: 4,
  },
  tabLabelActive: {
    color: COLORS.primary,
  },
  bankrollHeader: {
    padding: 24,
    alignItems: 'center',
  },
  bankrollTitle: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginBottom: 8,
  },
  bankrollAmount: {
    color: COLORS.text,
    fontSize: 36,
    fontWeight: 'bold',
  },
  bankrollChange: {
    color: COLORS.success,
    fontSize: 14,
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statBoxLabel: {
    color: COLORS.textMuted,
    fontSize: 12,
    marginBottom: 4,
  },
  statBoxValue: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: 'bold',
  },
  profileHeader: {
    padding: 24,
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  profileName: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '600',
  },
  profileEmail: {
    color: COLORS.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
});
