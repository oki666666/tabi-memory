import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ChevronLeft,
  MapPin,
  ChevronRight,
  Heart,
  Send,
  Calendar,
  Navigation,
} from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius } from '@/constants/design';
import { MOCK_PHOTOS, MOCK_MEMOS } from '@/constants/mockData';

export default function PhotoDetailScreen() {
  const { photoId } = useLocalSearchParams<{ photoId: string }>();
  const insets = useSafeAreaInsets();
  const [memoText, setMemoText] = useState('');

  const photo = MOCK_PHOTOS.find((p) => p.id === photoId) ?? MOCK_PHOTOS[4];
  const memos = MOCK_MEMOS.filter((m) => m.photo_id === photo.id);

  const handleSubmitMemo = () => {
    if (!memoText.trim()) return;
    // TODO: Supabase に保存
    Alert.alert('メモを追加しました', memoText.trim());
    setMemoText('');
  };

  const takenAt = new Date(photo.taken_at);
  const month = takenAt.getMonth() + 1;
  const day = takenAt.getDate();
  const hours = takenAt.getHours().toString().padStart(2, '0');
  const minutes = takenAt.getMinutes().toString().padStart(2, '0');
  const metaLabel = `${month}/${day} ${hours}:${minutes}・${photo.trip_day}日目`;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {/* Photo Area */}
      <View style={styles.photoArea}>
        <Image
          source={{ uri: photo.full_url }}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
        />

        {/* Top Bar Overlay */}
        <LinearGradient
          colors={['rgba(0,0,0,0.5)', 'transparent']}
          style={[styles.topBar, { paddingTop: insets.top + Spacing.sm }]}
        >
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
            hitSlop={8}
          >
            <ChevronLeft size={24} color={Colors.white} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.mapPinBtn} hitSlop={8}>
            <Navigation size={20} color={Colors.white} />
          </TouchableOpacity>
        </LinearGradient>
      </View>

      {/* Detail Content */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Meta Row */}
        <View style={styles.metaRow}>
          <View style={styles.metaLeft}>
            <Calendar size={14} color={Colors.textSecondary} />
            <Text style={styles.metaText}>{metaLabel}</Text>
          </View>
          <View style={styles.metaRight}>
            <View
              style={[
                styles.avatarSmall,
                { backgroundColor: photo.uploader.avatar_color },
              ]}
            />
            <Text style={styles.metaText}>@{photo.uploader.username}</Text>
          </View>
        </View>

        {/* Spot Row */}
        <TouchableOpacity style={styles.spotRow} activeOpacity={0.7}>
          <MapPin size={20} color={Colors.primary} />
          <View style={styles.spotInfo}>
            <Text style={styles.spotName}>{photo.place_name}</Text>
            <Text style={styles.spotAddress}>
              京都府京都市東山区・徒歩2分
            </Text>
          </View>
          <ChevronRight size={16} color={Colors.textSecondary} />
        </TouchableOpacity>

        {/* Memo Section */}
        <View style={styles.memoSection}>
          <Text style={styles.memoLabel}>メモ</Text>
          {memos.map((memo) => (
            <View key={memo.id} style={styles.memoItem}>
              <View style={styles.memoAuthorRow}>
                <View
                  style={[
                    styles.avatarSmall,
                    { backgroundColor: memo.author.avatar_color },
                  ]}
                />
                <Text style={styles.memoAuthorName}>
                  {memo.author.username}
                </Text>
              </View>
              <Text style={styles.memoText}>{memo.text}</Text>
              <View style={styles.memoLikeRow}>
                <Heart size={12} color={Colors.textSecondary} />
                <Text style={styles.memoLikeCount}>{memo.likes}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Memo Input */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom + Spacing.md }]}>
        <View style={styles.inputAvatar} />
        <TextInput
          style={styles.textInput}
          placeholder="メモを追加..."
          placeholderTextColor={Colors.textSecondary}
          value={memoText}
          onChangeText={setMemoText}
        />
        <TouchableOpacity
          style={[styles.sendBtn, !memoText.trim() && styles.sendBtnDisabled]}
          activeOpacity={0.7}
          onPress={handleSubmitMemo}
          disabled={!memoText.trim()}
        >
          <Send size={16} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgBase,
  },

  // Photo Area
  photoArea: {
    height: 400,
    overflow: 'hidden',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 100,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPinBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Scroll Content
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xxl,
    gap: Spacing.lg,
  },

  // Meta Row
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  metaLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  metaText: {
    fontSize: Typography.caption,
    fontWeight: Typography.regular,
    color: Colors.textSecondary,
  },
  avatarSmall: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },

  // Spot Row
  spotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.bgCard,
    borderRadius: Radius.sm,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  spotInfo: {
    flex: 1,
  },
  spotName: {
    fontSize: Typography.body,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  spotAddress: {
    fontSize: Typography.small,
    color: Colors.textSecondary,
  },

  // Memo Section
  memoSection: {
    gap: 10,
  },
  memoLabel: {
    fontSize: Typography.body,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  memoItem: {
    gap: 4,
  },
  memoAuthorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  memoAuthorName: {
    fontSize: Typography.caption,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  memoText: {
    fontSize: Typography.caption,
    color: Colors.textPrimary,
    paddingLeft: 32,
  },
  memoLikeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingLeft: 32,
  },
  memoLikeCount: {
    fontSize: Typography.small,
    color: Colors.textSecondary,
  },

  sendBtnDisabled: {
    opacity: 0.4,
  },

  // Input Bar
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: Colors.bgCard,
    paddingTop: 12,
    paddingHorizontal: Spacing.xxl,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  inputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.accentGold,
  },
  textInput: {
    flex: 1,
    height: 40,
    borderRadius: Radius.pill,
    backgroundColor: Colors.bgInput,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.caption,
    color: Colors.textPrimary,
  },
  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: Radius.pill,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
