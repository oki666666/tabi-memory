import React, { useState, useMemo, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ChevronLeft, X, Crosshair } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow, TAB_BAR_HEIGHT } from '@/constants/design';
import { MOCK_TRIPS, MOCK_PHOTOS } from '@/constants/mockData';
import TripTabSwitcher from '@/components/common/TripTabSwitcher';
import TabBar from '@/components/common/TabBar';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const DAY_CHIPS = [
  { label: '1日目', day: 1 },
  { label: '2日目', day: 2 },
  { label: '3日目', day: 3 },
];

// 京都中心部の初期表示リージョン
const KYOTO_REGION: Region = {
  latitude: 34.9949,
  longitude: 135.785,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export default function MapScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const trip = MOCK_TRIPS.find((t) => t.id === id) ?? MOCK_TRIPS[0];

  const mapRef = useRef<MapView>(null);
  const [activeDay, setActiveDay] = useState(1);
  const [selectedPlaceName, setSelectedPlaceName] = useState<string | null>('清水寺');

  // 座標を持つ写真だけを対象にする
  const photoPins = useMemo(
    () =>
      MOCK_PHOTOS.filter(
        (p) => p.trip_id === trip.id && p.latitude != null && p.longitude != null
      ),
    [trip.id]
  );

  // 日付フィルター適用済みピン
  const filteredPins = useMemo(
    () => photoPins.filter((p) => p.trip_day === activeDay),
    [photoPins, activeDay]
  );

  // 詳細カード用写真
  const detailPhotos = useMemo(
    () =>
      selectedPlaceName
        ? MOCK_PHOTOS.filter((p) => p.place_name === selectedPlaceName && p.trip_id === trip.id)
        : [],
    [selectedPlaceName, trip.id]
  );

  const handleTabChange = (tab: 'timeline' | 'map') => {
    if (tab === 'timeline') {
      router.back();
    }
  };

  const handleLocate = () => {
    mapRef.current?.animateToRegion(KYOTO_REGION, 400);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <ChevronLeft size={24} color={Colors.textPrimary} />
        </Pressable>
        <Text style={styles.headerTitle}>{trip.name}</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Tab Switcher */}
      <TripTabSwitcher activeTab="map" onTabChange={handleTabChange} />

      {/* Map Area */}
      <View style={styles.mapArea}>

        {/* MapView with MapTiler tiles */}
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFillObject}
          initialRegion={KYOTO_REGION}
          showsUserLocation={false}
          showsCompass={false}
          rotateEnabled={false}
        >

          {filteredPins.map((pin) => (
            <Marker
              key={pin.id}
              coordinate={{ latitude: pin.latitude!, longitude: pin.longitude! }}
              tracksViewChanges={false}
              onPress={() => setSelectedPlaceName(pin.place_name)}
            >
              <View
                style={[
                  styles.photoPin,
                  { borderColor: pin.trip_day === 1 ? Colors.primary : Colors.accentOrange },
                ]}
              >
                <Image source={{ uri: pin.thumbnail_url }} style={styles.photoPinImage} />
              </View>
            </Marker>
          ))}
        </MapView>

        {/* Day Filter Bar */}
        <View style={styles.dayFilterBar}>
          {DAY_CHIPS.map((chip) => {
            const isActive = chip.day === activeDay;
            return (
              <Pressable
                key={chip.day}
                style={[styles.dayChip, isActive ? styles.dayChipActive : styles.dayChipInactive]}
                onPress={() => setActiveDay(chip.day)}
              >
                <Text style={[styles.dayChipText, isActive ? styles.dayChipTextActive : styles.dayChipTextInactive]}>
                  {chip.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* Location Button */}
        <Pressable style={styles.locationButton} onPress={handleLocate}>
          <Crosshair size={22} color={Colors.primary} strokeWidth={2} />
        </Pressable>

        {/* Pin Detail Card */}
        {selectedPlaceName && detailPhotos.length > 0 && (
          <View style={styles.detailCard}>
            <View style={styles.detailHeader}>
              <View style={styles.detailInfo}>
                <Text style={styles.detailTitle}>{selectedPlaceName}</Text>
                <Text style={styles.detailMeta}>
                  {detailPhotos[0]?.taken_at.slice(11, 16)} · {detailPhotos.length}枚
                </Text>
              </View>
              <Pressable onPress={() => setSelectedPlaceName(null)} hitSlop={8}>
                <X size={20} color={Colors.textSecondary} />
              </Pressable>
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.photoStrip}
            >
              {detailPhotos.slice(0, 3).map((photo) => (
                <Image
                  key={photo.id}
                  source={{ uri: photo.thumbnail_url }}
                  style={styles.stripPhoto}
                />
              ))}
              {detailPhotos.length > 3 && (
                <View style={styles.stripMore}>
                  <Text style={styles.stripMoreText}>
                    +{detailPhotos.length - 3}
                  </Text>
                </View>
              )}
            </ScrollView>
          </View>
        )}

      </View>

      {/* Tab Bar */}
      <View style={{ backgroundColor: Colors.bgBase }}>
        <TabBar activeTab="home" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.bgBase,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 0,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.xxl,
  },
  headerTitle: {
    fontSize: Typography.heading,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  mapArea: {
    flex: 1,
    position: 'relative',
  },

  /* Day Filter */
  dayFilterBar: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.lg,
    flexDirection: 'row',
    gap: Spacing.sm,
    zIndex: 10,
  },
  dayChip: {
    borderRadius: Radius.pill,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  dayChipActive: {
    backgroundColor: Colors.primary,
  },
  dayChipInactive: {
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayChipText: {
    fontSize: 13,
    fontWeight: Typography.bold,
  },
  dayChipTextActive: {
    color: Colors.white,
  },
  dayChipTextInactive: {
    color: Colors.textPrimary,
  },

  /* Photo Pins */
  photoPin: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 3,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  photoPinImage: {
    width: '100%',
    height: '100%',
    borderRadius: 24,
  },

  /* Location Button */
  locationButton: {
    position: 'absolute',
    right: Spacing.lg,
    bottom: TAB_BAR_HEIGHT + 180,
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    backgroundColor: Colors.bgCard,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.card,
    zIndex: 10,
  },

  /* Detail Card */
  detailCard: {
    position: 'absolute',
    bottom: TAB_BAR_HEIGHT + 60,
    left: Spacing.lg,
    width: SCREEN_WIDTH - 32,
    borderRadius: Radius.lg,
    backgroundColor: Colors.bgCard,
    padding: Spacing.lg,
    ...Shadow.card,
    zIndex: 10,
  },
  detailHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  detailInfo: {
    flex: 1,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  detailMeta: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  photoStrip: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  stripPhoto: {
    width: 72,
    height: 64,
    borderRadius: Radius.sm,
  },
  stripMore: {
    width: 72,
    height: 64,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgInput,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stripMoreText: {
    fontSize: Typography.caption,
    fontWeight: Typography.bold,
    color: Colors.textSecondary,
  },
});
