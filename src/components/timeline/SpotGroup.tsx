import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { MapPin } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { Colors, Radius, Spacing } from '@/constants/design';

type Photo = {
  id: string;
  thumbnail_url: string;
};

type Memo = {
  id: string;
  author: { username: string; avatar_color: string };
  text: string;
};

type SpotGroupProps = {
  spotName: string;
  time: string;
  photos: Photo[];
  memos: Memo[];
};

const MAX_VISIBLE = 6;
const COLUMNS = 3;
const PHOTO_GAP = 4;
const CONTAINER_PADDING = 24;

export default function SpotGroup({ spotName, time, photos, memos }: SpotGroupProps) {
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const containerWidth = screenWidth - CONTAINER_PADDING * 2;
  const photoSize = (containerWidth - PHOTO_GAP * (COLUMNS - 1)) / COLUMNS;

  const visiblePhotos = photos.slice(0, MAX_VISIBLE);
  const extraCount = photos.length - MAX_VISIBLE;

  return (
    <View style={styles.container}>
      {/* Spot label */}
      <View style={styles.spotLabel}>
        <MapPin size={14} color={Colors.primary} strokeWidth={2} />
        <Text style={styles.spotName}>{spotName}</Text>
        <Text style={styles.time}>{time}</Text>
      </View>

      {/* Photo grid */}
      {visiblePhotos.length > 0 && (
        <View style={styles.photoGrid}>
          {visiblePhotos.map((photo, index) => {
            const isLast = index === visiblePhotos.length - 1 && extraCount > 0;
            return (
              <Pressable
                key={photo.id}
                onPress={() => router.push(`/trip/photo/${photo.id}` as any)}
                style={[
                  styles.photoWrapper,
                  { width: photoSize, height: photoSize },
                ]}
              >
                <Image
                  source={{ uri: photo.thumbnail_url }}
                  style={styles.photo}
                />
                {isLast && (
                  <View style={styles.overlay}>
                    <Text style={styles.overlayText}>+{extraCount}</Text>
                  </View>
                )}
              </Pressable>
            );
          })}
        </View>
      )}

      {/* Memos */}
      {memos.map((memo) => (
        <View key={memo.id} style={styles.memoRow}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: memo.author.avatar_color },
            ]}
          />
          <Text style={styles.memoText}>
            @{memo.author.username}: {memo.text}
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 10,
  },
  spotLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  spotName: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  time: {
    fontSize: 13,
    fontWeight: '400',
    color: Colors.textSecondary,
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: PHOTO_GAP,
  },
  photoWrapper: {
    borderRadius: Radius.sm,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.overlayDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.sm,
  },
  overlayText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  memoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
  memoText: {
    fontSize: 14,
    color: Colors.textPrimary,
    flex: 1,
  },
});
