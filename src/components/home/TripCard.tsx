import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { ChevronRight, Calendar, Users } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors, Shadow, Radius, Spacing } from '@/constants/design';
import type { Trip } from '@/types/domain';

function formatDateRange(start: string, end: string): string {
  const s = new Date(start);
  const e = new Date(end);
  const sm = s.getMonth() + 1;
  const sd = s.getDate();
  const em = e.getMonth() + 1;
  const ed = e.getDate();
  return `${sm}/${sd} - ${em}/${ed}`;
}

export default function TripCard({ trip }: { trip: Trip }) {
  const router = useRouter();

  return (
    <Pressable
      style={styles.card}
      onPress={() => router.push(`/trip/${trip.id}/timeline`)}
    >
      {/* Cover image area */}
      <View style={styles.coverArea}>
        {trip.cover_url ? (
          <Image
            source={{ uri: trip.cover_url }}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            cachePolicy="memory-disk"
          />
        ) : (
          <View style={[StyleSheet.absoluteFill, styles.coverFallback]} />
        )}
        {/* Badge overlay */}
        <View style={styles.badgeRow}>
          {trip.status === 'ongoing' && (
            <>
              <View style={styles.badgeDayContainer}>
                <Text style={styles.badgeDayText}>{trip.current_day}日目</Text>
              </View>
              <View style={styles.badgeOngoingContainer}>
                <Text style={styles.badgeOngoingText}>旅行中</Text>
              </View>
            </>
          )}
          {trip.status === 'upcoming' && (
            <View style={styles.badgeOngoingContainer}>
              <Text style={styles.badgeOngoingText}>
                {trip.days_until}日後に出発
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Info row */}
      <View style={styles.infoRow}>
        <View style={styles.infoLeft}>
          <Text style={styles.tripName} numberOfLines={1}>
            {trip.name}
          </Text>
          <View style={styles.metaRow}>
            <Calendar size={13} color={Colors.textSecondary} strokeWidth={2} />
            <Text style={styles.metaText}>
              {formatDateRange(trip.start_date, trip.end_date)}
            </Text>
            <Users size={13} color={Colors.textSecondary} strokeWidth={2} />
            <Text style={styles.metaText}>{trip.member_count}</Text>
          </View>
        </View>
        <ChevronRight size={20} color={Colors.textSecondary} strokeWidth={2} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 200,
    borderRadius: Radius.lg,
    backgroundColor: Colors.bgCard,
    overflow: 'hidden',
    ...Shadow.card,
  },
  coverArea: {
    flex: 1,
  },
  coverFallback: {
    backgroundColor: Colors.bgInput,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
  },
  badgeDayContainer: {
    backgroundColor: '#3D8A5A70',
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  badgeDayText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  badgeOngoingContainer: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
  },
  badgeOngoingText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  infoLeft: {
    flex: 1,
    gap: 4,
  },
  tripName: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metaText: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.textSecondary,
  },
});
