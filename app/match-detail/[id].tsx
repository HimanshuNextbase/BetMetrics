import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, router } from 'expo-router';

// Mock data - in real app would fetch based on ID
const MATCH_DATA = {
  id: '1',
  league: 'Premier League',
  sport: 'soccer',
  homeTeam: {
    name: 'Manchester City',
    shortName: 'MCI',
    position: 2,
    form: ['W', 'W', 'D', 'W', 'W'],
  },
  awayTeam: {
    name: 'Arsenal',
    shortName: 'ARS',
    position: 1,
    form: ['W', 'W', 'W', 'D', 'W'],
  },
  matchTime: 'Today 15:00',
  venue: 'Etihad Stadium',
  prediction: {
    outcome: 'Home Win',
    confidence: 78,
    odds: 1.85,
    reasoning: [
      { factor: 'Home Advantage', weight: 20, description: 'City have won 12 of last 15 home games' },
      { factor: 'Recent Form', weight: 25, description: 'City unbeaten in 8, Arsenal won 4 straight' },
      { factor: 'H2H Record', weight: 15, description: 'City won 7 of last 10 meetings' },
      { factor: 'Key Injuries', weight: 10, description: 'Arsenal missing Partey, City at full strength' },
      { factor: 'Tactical Analysis', weight: 20, description: 'Pep\'s system historically counters Arteta' },
      { factor: 'Motivation', weight: 10, description: 'Title race crucial match for both sides' },
    ],
  },
  oddsComparison: [
    { bookmaker: 'DraftKings', odds: 1.85, best: true },
    { bookmaker: 'FanDuel', odds: 1.83, best: false },
    { bookmaker: 'BetMGM', odds: 1.84, best: false },
    { bookmaker: 'Bet365', odds: 1.82, best: false },
  ],
  historicalAccuracy: {
    similarMatches: 24,
    correct: 19,
    accuracy: 79,
  },
};

const FACTOR_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4'];

function getConfidenceColor(confidence: number) {
  if (confidence >= 75) return '#10B981';
  if (confidence >= 60) return '#F59E0B';
  return '#EF4444';
}

export default function MatchDetailScreen() {
  const { id } = useLocalSearchParams();
  const match = MATCH_DATA;
  const confidenceColor = getConfidenceColor(match.prediction.confidence);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#F9FAFB" />
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>{match.league}</Text>
          <Text style={styles.headerSubtitle}>{match.matchTime}</Text>
        </View>

        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Match Header */}
        <View style={styles.matchHeader}>
          <View style={styles.teamSection}>
            <View style={styles.teamBadge}>
              <Text style={styles.teamInitial}>{match.homeTeam.shortName.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.homeTeam.name}</Text>
            <View style={styles.formContainer}>
              {match.homeTeam.form.map((result, i) => (
                <View 
                  key={i} 
                  style={[
                    styles.formBadge,
                    result === 'W' ? styles.formWin : result === 'D' ? styles.formDraw : styles.formLoss
                  ]}
                >
                  <Text style={styles.formText}>{result}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.vsContainer}>
            <Text style={styles.vsText}>VS</Text>
          </View>

          <View style={styles.teamSection}>
            <View style={styles.teamBadge}>
              <Text style={styles.teamInitial}>{match.awayTeam.shortName.charAt(0)}</Text>
            </View>
            <Text style={styles.teamName}>{match.awayTeam.name}</Text>
            
            <View style={styles.formContainer}>
              {match.awayTeam.form.map((result, i) => (
                <View 
                  key={i} 
                  style={[
                    styles.formBadge,
                    result === 'W' ? styles.formWin : result === 'D' ? styles.formDraw : styles.formLoss
                  ]}
                >
                  <Text style={styles.formText}>{result}</Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* AI Prediction Card */}
        <View style={styles.predictionCard}>
          <View style={styles.predictionHeader}>
            <View style={styles.aiBadge}>
              <Ionicons name="sparkles" size={16} color="#3B82F6" />
              <Text style={styles.aiBadgeText}>AI Prediction</Text>
            </View>

            <View style={[styles.confidenceBadge, { backgroundColor: `${confidenceColor}20` }]}>
              <Text style={[styles.confidenceText, { color: confidenceColor }]}>
                {match.prediction.confidence}% Confidence
              </Text>
            </View>
          </View>

          <View style={styles.predictionBody}>
            <Text style={styles.predictionOutcome}>{match.prediction.outcome}</Text>
            
            <View style={styles.predictionMeta}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Best Odds</Text>
                <Text style={styles.metaValue}>{match.prediction.odds}</Text>
              </View>

              <View style={styles.metaDivider} />

              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Similar Picks</Text>
                <Text style={styles.metaValue}>{match.historicalAccuracy.accuracy}% won</Text>
              </View>

              <View style={styles.metaDivider} />

              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Expected Value</Text>
                <Text style={styles.metaValue}>+12.4%</Text>
              </View>
            </View>
          </View>

          {/* Confidence Ring */}
          <View style={styles.confidenceRingContainer}>
            <View style={styles.confidenceRingOuter}>
              <View style={[styles.confidenceRingInner, { borderColor: confidenceColor }]}>
                <Text style={[styles.confidenceRingValue, { color: confidenceColor }]}>
                  {match.prediction.confidence}%
                </Text>
                <Text style={styles.confidenceRingLabel}>Confidence</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Prediction Explanation */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why This Pick?</Text>

          <View style={styles.factorsList}>
            {match.prediction.reasoning.map((factor, index) => (
              <View key={factor.factor} style={styles.factorItem}>
                <View style={styles.factorHeader}>
                  <View style={[styles.factorDot, { backgroundColor: FACTOR_COLORS[index % FACTOR_COLORS.length] }]} />
                  <Text style={styles.factorName}>{factor.factor}</Text>
                  <Text style={styles.factorWeight}>{factor.weight}% weight</Text>
                </View>

                <View style={styles.factorBarContainer}>
                  <View 
                    style={[
                      styles.factorBar, 
                      { 
                        width: `${factor.weight}%`,
                        backgroundColor: FACTOR_COLORS[index % FACTOR_COLORS.length]
                      }
                    ]} 
                  />
                </View>

                <Text style={styles.factorDescription}>{factor.description}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Odds Comparison */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Odds Comparison</Text>
            <Text style={styles.oddsUpdated}>Updated 2 min ago</Text>
          </View>

          <View style={styles.oddsList}>
            {match.oddsComparison.map((bookmaker) => (
              <View key={bookmaker.bookmaker} style={styles.oddsItem}>
                <Text style={styles.bookmakerName}>{bookmaker.bookmaker}</Text>
                
                <View style={styles.oddsRight}>
                  <Text style={[
                    styles.oddsValue,
                    bookmaker.best && styles.oddsValueBest
                  ]}>
                    {bookmaker.odds.toFixed(2)}
                  </Text>
                  
                  {bookmaker.best && (
                    <View style={styles.bestBadge}>
                      <Text style={styles.bestBadgeText}>Best</Text>
                    </View>
                  )}
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity style={styles.logBetButton}>
            <Ionicons name="add-circle" size={20} color="#FFFFFF" />
            <Text style={styles.logBetText}>Log This Bet</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.reminderButton}>
            <Ionicons name="notifications-outline" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030712',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    width: 44,
    height: 44,
    backgroundColor: '#1F2937',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerCenter: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  headerSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 2,
  },
  placeholder: {
    width: 44,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
  },
  matchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 24,
  },
  teamSection: {
    flex: 1,
    alignItems: 'center',
  },
  teamBadge: {
    width: 64,
    height: 64,
    backgroundColor: '#1F2937',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  teamInitial: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F9FAFB',
  },
  teamName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F9FAFB',
    textAlign: 'center',
    marginBottom: 10,
  },
  formContainer: {
    flexDirection: 'row',
    gap: 4,
  },
  formBadge: {
    width: 24,
    height: 24,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  formWin: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
  },
  formDraw: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
  },
  formLoss: {
    backgroundColor: 'rgba(239, 68, 68, 0.2)',
  },
  formText: {
    fontSize: 11,
    fontWeight: '700',
  },
  vsContainer: {
    paddingHorizontal: 16,
  },
  vsText: {
    fontSize: 16,
    fontWeight: '800',
    color: '#4B5563',
  },
  predictionCard: {
    backgroundColor: '#111827',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(75, 85, 99, 0.3)',
    marginBottom: 24,
  },
  predictionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  aiBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3B82F6',
  },
  confidenceBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  confidenceText: {
    fontSize: 13,
    fontWeight: '600',
  },
  predictionBody: {
    alignItems: 'center',
    marginBottom: 20,
  },
  predictionOutcome: {
    fontSize: 28,
    fontWeight: '700',
    color: '#F9FAFB',
    marginBottom: 16,
  },
  predictionMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  metaLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#F9FAFB',
  },
  metaDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(75, 85, 99, 0.3)',
  },
  confidenceRingContainer: {
    alignItems: 'center',
  },
  confidenceRingOuter: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1F2937',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confidenceRingInner: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#111827',
  },
  confidenceRingValue: {
    fontSize: 28,
    fontWeight: '700',
  },
  confidenceRingLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  oddsUpdated: {
    fontSize: 12,
    color: '#6B7280',
  },
  factorsList: {
    gap: 12,
  },
  factorItem: {
    backgroundColor: '#111827',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(75, 85, 99, 0.3)',
  },
  factorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  factorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  factorName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#F9FAFB',
  },
  factorWeight: {
    fontSize: 12,
    color: '#6B7280',
  },
  factorBarContainer: {
    height: 4,
    backgroundColor: '#1F2937',
    borderRadius: 2,
    overflow: 'hidden',
    marginBottom: 8,
  },
  factorBar: {
    height: '100%',
    borderRadius: 2,
  },
  factorDescription: {
    fontSize: 13,
    color: '#9CA3AF',
    lineHeight: 18,
  },
  oddsList: {
    backgroundColor: '#111827',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(75, 85, 99, 0.3)',
    overflow: 'hidden',
  },
  oddsItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(75, 85, 99, 0.2)',
  },
  bookmakerName: {
    fontSize: 15,
    color: '#F9FAFB',
  },
  oddsRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  oddsValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  oddsValueBest: {
    color: '#10B981',
  },
  bestBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  bestBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#10B981',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  logBetButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 14,
  },
  logBetText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  reminderButton: {
    width: 56,
    height: 56,
    backgroundColor: '#1F2937',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomPadding: {
    height: 40,
  },
});
