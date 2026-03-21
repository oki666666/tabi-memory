import React, { useMemo } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { Colors, Typography, Spacing, TAB_BAR_HEIGHT } from '@/constants/design';
import type { TabKey } from '@/components/common/TabBar';
import { MOCK_PHOTOS, MOCK_MEMOS, MOCK_TIMELINE_MEMOS } from '@/constants/mockData';
import TripTabSwitcher from '@/components/common/TripTabSwitcher';
import TabBar from '@/components/common/TabBar';
import DayHeader from '@/components/timeline/DayHeader';
import SpotGroup from '@/components/timeline/SpotGroup';
import TimeMemoRow from '@/components/timeline/TimeMemoRow';

const MEMBER_COLORS = ['#3D8A5A', '#D4A64A', '#D89575'];

export default function TimelineScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const kyotoPhotos = useMemo(
    () => MOCK_PHOTOS.filter((p) => p.place_name === '京都駅'),
    []
  );
  const kiyomizuPhotos = useMemo(
    () => MOCK_PHOTOS.filter((p) => p.place_name === '清水寺'),
    []
  );
  const kyotoMemos = useMemo(
    () => MOCK_MEMOS.filter((m) => m.photo_id === 'p1'),
    []
  );
  const kiyomizuMemos = useMemo(
    () => MOCK_MEMOS.filter((m) => m.photo_id === 'p5'),
    []
  );
  const timelineMemo = MOCK_TIMELINE_MEMOS[0];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      {/* Trip Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Pressable onPress={() => router.back()} hitSlop={12}>
            <ChevronLeft size={24} color={Colors.textPrimary} strokeWidth={2} />
          </Pressable>
          <Text style={styles.tripName}>京都・奈良旅行</Text>
        </View>
        <View style={styles.headerRight}>
          {MEMBER_COLORS.map((color, i) => (
            <View
              key={i}
              style={[
                styles.memberCircle,
                { backgroundColor: color, marginLeft: i === 0 ? 0 : -8 },
              ]}
            />
          ))}
        </View>
      </View>

      {/* Tab Switcher */}
      <TripTabSwitcher
        activeTab="timeline"
        onTabChange={(tab) => {
          if (tab === 'map') {
            router.push(`/trip/${id}/map`);
          }
        }}
      />

      {/* Timeline Content */}
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <DayHeader day={1} date="3/19" dayOfWeek="水" />

        <SpotGroup
          spotName="京都駅"
          time="9:20"
          photos={kyotoPhotos}
          memos={kyotoMemos}
        />

        <SpotGroup
          spotName="清水寺"
          time="11:45"
          photos={kiyomizuPhotos}
          memos={kiyomizuMemos}
        />

        <TimeMemoRow
          time="13:10"
          text={timelineMemo?.text ?? '湯葉ランチ当たりだった 🍴'}
        />

        {/* Bottom spacer for FAB + TabBar */}
        <View style={{ height: TAB_BAR_HEIGHT + 100 }} />
      </ScrollView>

      {/* Tab Bar */}
      <View style={styles.tabBarContainer}>
        <TabBar activeTab="home" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.bgBase,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 0,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.md,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  tripName: {
    fontSize: Typography.heading,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  memberCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.bgBase,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl,
  },
  tabBarContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
