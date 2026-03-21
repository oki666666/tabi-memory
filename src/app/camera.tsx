import { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Pressable,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { X, Zap, MapPin, Clock, Map as MapIcon, RefreshCw, Camera } from 'lucide-react-native';
import { Colors, Typography, Radius, Spacing, TAB_BAR_HEIGHT } from '@/constants/design';
import { useTripStore, makePhoto } from '@/stores/tripStore';
import TabBar from '@/components/common/TabBar';

const { width: SCREEN_W } = Dimensions.get('window');

export default function CameraScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const topOffset = insets.top + Spacing.sm;

  const ongoingTrip = useTripStore((s) => s.ongoingTrip)();
  const addPhoto = useTripStore((s) => s.addPhoto);

  const [lastPhotoUri, setLastPhotoUri] = useState<string | null>(null);
  const [lastPhotoId, setLastPhotoId] = useState<string | null>(null);
  const simIndexRef = useRef(0);

  // シミュレータ対応: フォトライブラリから選択して「撮影」扱い
  const handleShutter = async () => {
    if (!ongoingTrip) {
      Alert.alert(
        '旅行中の旅がありません',
        '旅を作成してから撮影してください。',
        [
          { text: 'キャンセル', style: 'cancel' },
          { text: '旅を作る', onPress: () => router.push('/trip/create') },
        ]
      );
      return;
    }

    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      await pickFromLibrary();
      return;
    }

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: false,
        quality: 0.85,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;
        const photo = makePhoto(
          ongoingTrip.id,
          ongoingTrip.current_day ?? 1,
          uri,
        );
        addPhoto(photo);
        setLastPhotoUri(uri);
        setLastPhotoId(photo.id);
      }
    } catch {
      // シミュレータなどカメラが使えない場合はモック画像で撮影をシミュレート
      const SIM_PHOTOS = [
        'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800',
        'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800',
        'https://images.unsplash.com/photo-1671372612946-f9b750fa4cb4?w=800',
        'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=800',
        'https://images.unsplash.com/photo-1624601573012-efb68931cc8f?w=800',
        'https://images.unsplash.com/photo-1598177183308-ec8555cbfe76?w=800',
      ];
      const uri = SIM_PHOTOS[simIndexRef.current % SIM_PHOTOS.length];
      simIndexRef.current += 1;
      const photo = makePhoto(ongoingTrip.id, ongoingTrip.current_day ?? 1, uri);
      addPhoto(photo);
      setLastPhotoUri(uri);
      setLastPhotoId(photo.id);
    }
  };


  const pickFromLibrary = async () => {
    if (!ongoingTrip) return;

    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('権限が必要です', 'フォトライブラリへのアクセスを許可してください。');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      quality: 0.85,
    });
    if (!result.canceled) {
      const uri = result.assets[0].uri;
      const photo = makePhoto(
        ongoingTrip.id,
        ongoingTrip.current_day ?? 1,
        uri,
      );
      addPhoto(photo);
      setLastPhotoUri(uri);
      setLastPhotoId(photo.id);
    }
  };

  return (
    <View style={styles.root}>
      {/* Camera viewfinder placeholder */}
      <View style={styles.cameraPlaceholder}>
        <Camera size={64} color="rgba(255,255,255,0.15)" strokeWidth={1} />
      </View>

      {/* ── Top Bar ── */}
      <View style={styles.topBar}>
        <View style={styles.topGradient} />

        {/* Close */}
        <Pressable
          style={[styles.circleBtn, { left: 16, top: topOffset }]}
          onPress={() => router.back()}
          hitSlop={8}
        >
          <X size={20} color={Colors.white} strokeWidth={2} />
        </Pressable>

        {/* Flash */}
        <Pressable style={[styles.circleBtn, { left: 66, top: topOffset }]}>
          <Zap size={20} color={Colors.white} strokeWidth={2} />
        </Pressable>

        {/* Trip badge */}
        <View style={[styles.tripBadge, { left: 116, top: topOffset + 4 }]}>
          <MapPin size={12} color={Colors.white} strokeWidth={2} />
          <Text style={styles.tripBadgeText} numberOfLines={1}>
            {ongoingTrip ? `${ongoingTrip.name}・${ongoingTrip.current_day ?? 1}日目` : '旅行中なし'}
          </Text>
        </View>

        {/* 地図ショートカット */}
        <Pressable
          style={[styles.circleBtn, { right: 16, top: topOffset }]}
          onPress={() =>
            ongoingTrip
              ? router.push(`/trip/${ongoingTrip.id}/map`)
              : Alert.alert('旅行中の旅がありません')
          }
          hitSlop={8}
        >
          <MapIcon size={20} color={Colors.white} strokeWidth={2} />
        </Pressable>

        {/* タイムラインショートカット */}
        <Pressable
          style={[styles.circleBtn, { right: 16, top: topOffset + 52 }]}
          onPress={() =>
            ongoingTrip
              ? router.push(`/trip/${ongoingTrip.id}/timeline`)
              : Alert.alert('旅行中の旅がありません')
          }
          hitSlop={8}
        >
          <Clock size={20} color={Colors.white} strokeWidth={2} />
        </Pressable>
      </View>

      {/* ── Bottom Bar ── */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomGradient} />

        {/* Thumbnail（最後に撮った写真）*/}
        <Pressable
          style={[styles.thumbnail, { left: 30, top: 55 }]}
          onPress={() =>
            lastPhotoId
              ? router.push(`/trip/photo/${lastPhotoId}`)
              : undefined
          }
        >
          {lastPhotoUri ? (
            <Image source={{ uri: lastPhotoUri }} style={styles.thumbnailImage} />
          ) : (
            <View style={[styles.thumbnailImage, styles.thumbnailEmpty]} />
          )}
        </Pressable>

        {/* Shutter */}
        <View style={styles.shutterOuter}>
          <Pressable style={styles.shutterInner} onPress={handleShutter} />
        </View>

        {/* Flip / Library fallback */}
        <Pressable
          style={[styles.circleBtn52, { right: 30, top: 55 }]}
          onPress={pickFromLibrary}
        >
          <RefreshCw size={22} color={Colors.white} strokeWidth={2} />
        </Pressable>
      </View>

      {/* ── TabBar Overlay ── */}
      <View style={styles.tabBarOverlay}>
        <TabBar activeTab="camera" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.black,
  },
  cameraPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#0A0A0A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Top Bar ── */
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 160,
    zIndex: 10,
  },
  topGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.scrimDark,
  },

  /* ── Bottom Bar ── */
  bottomBar: {
    position: 'absolute',
    bottom: TAB_BAR_HEIGHT,
    left: 0,
    right: 0,
    height: 180,
    zIndex: 10,
  },
  tabBarOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 20,
  },
  bottomGradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: Colors.scrimDark,
  },

  /* ── Circle 40×40 ── */
  circleBtn: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderRadius: Radius.pill,
    backgroundColor: Colors.scrimBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Circle 52×52 ── */
  circleBtn52: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: Radius.pill,
    backgroundColor: Colors.scrimBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ── Trip badge ── */
  tripBadge: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.scrimBtn,
    borderRadius: Radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 14,
    maxWidth: 220,
  },
  tripBadgeText: {
    color: Colors.white,
    fontSize: Typography.small,
    fontWeight: Typography.medium,
    fontFamily: 'Outfit-Medium',
  },

  /* ── Thumbnail ── */
  thumbnail: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: Radius.sm,
    borderWidth: 2,
    borderColor: Colors.borderWhite,
    overflow: 'hidden',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
  thumbnailEmpty: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },

  /* ── Shutter ── */
  shutterOuter: {
    position: 'absolute',
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: Colors.white,
    backgroundColor: 'transparent',
    left: (SCREEN_W - 72) / 2,
    top: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.white,
  },
});
