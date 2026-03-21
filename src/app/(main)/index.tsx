import React, { useMemo, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors, Typography, Shadow, Spacing, TAB_BAR_HEIGHT } from '@/constants/design';
import { MOCK_USER } from '@/constants/mockData';
import { useTripStore } from '@/stores/tripStore';
import TripCard from '@/components/home/TripCard';
import FAB from '@/components/common/FAB';
import TabBar from '@/components/common/TabBar';

// アプリ起動時の自動カメラ起動は1回だけ行う（再マウント時はスキップ）
let _autoLaunchDone = false;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const trips = useTripStore((s) => s.trips);
  const ongoingTrip = useTripStore((s) => s.ongoingTrip)();

  useEffect(() => {
    if (_autoLaunchDone) return;
    _autoLaunchDone = true;
    if (ongoingTrip) {
      // replace ではなく push でスタックに (main) を残す → back() で戻れる
      router.push('/camera');
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const ongoingTrips = useMemo(
    () => trips.filter((t) => t.status === 'ongoing'),
    [trips]
  );
  const upcomingTrips = useMemo(
    () => trips.filter((t) => t.status === 'upcoming'),
    [trips]
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={styles.greeting}>
            おかえりなさい {MOCK_USER.username} 👋
          </Text>
          <Text style={styles.title}>あなたの旅</Text>
        </View>
        <Pressable style={styles.bellButton}>
          <Bell size={20} color={Colors.textPrimary} strokeWidth={2} />
        </Pressable>
      </View>

      {/* Scrollable content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Ongoing section */}
        {ongoingTrips.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>旅行中</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{ongoingTrips.length}</Text>
              </View>
            </View>
            {ongoingTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </>
        )}

        {/* Upcoming section */}
        {upcomingTrips.length > 0 && (
          <>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>予定の旅</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{upcomingTrips.length}</Text>
              </View>
            </View>
            {upcomingTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </>
        )}
      </ScrollView>

      {/* FAB */}
      <FAB variant="create" onPress={() => router.push('/trip/create')} />

      {/* TabBar */}
      <View style={styles.tabBarWrapper}>
        <TabBar activeTab="home" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgBase,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.sm,
  },
  headerLeft: {
    gap: 2,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '400',
    color: Colors.textSecondary,
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  bellButton: {
    width: 44,
    height: 44,
    borderRadius: 100,
    backgroundColor: Colors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    gap: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl + TAB_BAR_HEIGHT,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  badge: {
    backgroundColor: Colors.primary,
    borderRadius: 100,
    minWidth: 22,
    height: 22,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  badgeText: {
    fontSize: Typography.small,
    fontWeight: Typography.bold,
    color: Colors.white,
    fontFamily: 'Outfit-SemiBold',
  },
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
