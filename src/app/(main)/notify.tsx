import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bell } from 'lucide-react-native';
import { Colors, Typography, Spacing, TAB_BAR_HEIGHT } from '@/constants/design';
import TabBar from '@/components/common/TabBar';

const MOCK_NOTIFICATIONS = [
  { id: '1', text: 'はなさんが写真にメモを追加しました', time: '10分前' },
  { id: '2', text: 'たろうさんが京都旅行に参加しました', time: '1時間前' },
  { id: '3', text: '旅「沖縄グループ旅行」まであと7日です', time: '昨日' },
];

export default function NotifyScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.title}>通知</Text>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: TAB_BAR_HEIGHT + Spacing.xl }]}
        showsVerticalScrollIndicator={false}
      >
        {MOCK_NOTIFICATIONS.map((n) => (
          <View key={n.id} style={styles.item}>
            <View style={styles.iconWrap}>
              <Bell size={16} color={Colors.primary} strokeWidth={2} />
            </View>
            <View style={styles.itemBody}>
              <Text style={styles.itemText}>{n.text}</Text>
              <Text style={styles.itemTime}>{n.time}</Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.tabBarWrapper}>
        <TabBar activeTab="notify" />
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
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.sm,
  },
  title: {
    fontSize: Typography.title,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    fontFamily: 'Outfit-SemiBold',
  },
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
    backgroundColor: Colors.bgCard,
    borderRadius: 12,
    padding: Spacing.lg,
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${Colors.primary}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  itemBody: { flex: 1 },
  itemText: {
    fontSize: Typography.caption,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  itemTime: {
    fontSize: Typography.small,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
});
