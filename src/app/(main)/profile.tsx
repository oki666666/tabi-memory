import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MapPin, Camera, Calendar } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow, TAB_BAR_HEIGHT } from '@/constants/design';
import { MOCK_USER } from '@/constants/mockData';
import { useTripStore } from '@/stores/tripStore';
import TabBar from '@/components/common/TabBar';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const trips = useTripStore((s) => s.trips);
  const photos = useTripStore((s) => s.photos);

  const finishedCount = trips.filter((t) => t.status === 'finished').length;
  const ongoingCount  = trips.filter((t) => t.status === 'ongoing').length;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.content, { paddingBottom: TAB_BAR_HEIGHT + Spacing.xl }]}
      >
        {/* Avatar + Name */}
        <View style={styles.avatarSection}>
          <View style={[styles.avatar, { backgroundColor: MOCK_USER.avatar_color }]}>
            <Text style={styles.avatarInitial}>
              {MOCK_USER.username.slice(0, 1)}
            </Text>
          </View>
          <Text style={styles.username}>{MOCK_USER.username}</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Calendar size={20} color={Colors.primary} strokeWidth={2} />
            <Text style={styles.statNum}>{trips.length}</Text>
            <Text style={styles.statLabel}>旅</Text>
          </View>
          <View style={styles.statCard}>
            <Camera size={20} color={Colors.primary} strokeWidth={2} />
            <Text style={styles.statNum}>{photos.length}</Text>
            <Text style={styles.statLabel}>写真</Text>
          </View>
          <View style={styles.statCard}>
            <MapPin size={20} color={Colors.primary} strokeWidth={2} />
            <Text style={styles.statNum}>{ongoingCount}</Text>
            <Text style={styles.statLabel}>旅行中</Text>
          </View>
        </View>

        {/* Menu */}
        {['設定', 'フィードバックを送る', 'ログアウト'].map((label) => (
          <Pressable key={label} style={styles.menuItem}>
            <Text style={[styles.menuLabel, label === 'ログアウト' && { color: '#E05C5C' }]}>
              {label}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.tabBarWrapper}>
        <TabBar activeTab="profile" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgBase,
  },
  content: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.xl,
    gap: Spacing.lg,
  },
  avatarSection: {
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xl,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontSize: 32,
    fontWeight: Typography.bold,
    color: Colors.white,
    fontFamily: 'Outfit-SemiBold',
  },
  username: {
    fontSize: Typography.heading,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    fontFamily: 'Outfit-SemiBold',
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.md,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.xs,
    ...Shadow.card,
  },
  statNum: {
    fontSize: Typography.heading,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    fontFamily: 'Outfit-SemiBold',
  },
  statLabel: {
    fontSize: Typography.small,
    color: Colors.textSecondary,
  },
  menuItem: {
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.sm,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  menuLabel: {
    fontSize: Typography.body,
    color: Colors.textPrimary,
  },
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
