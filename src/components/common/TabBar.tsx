import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Home, Camera, Bell, User } from 'lucide-react-native';
import { Colors, Shadow, Spacing, Radius } from '@/constants/design';

export type TabKey = 'home' | 'camera' | 'notify' | 'profile';

type TabDef =
  | { key: 'camera'; type: 'center' }
  | { key: Exclude<TabKey, 'camera'>; type: 'normal'; label: string; icon: typeof Home; route: string };

const tabs: TabDef[] = [
  { key: 'home',    type: 'normal', label: 'HOME',    icon: Home, route: '/(main)' },
  { key: 'camera',  type: 'center' },
  { key: 'notify',  type: 'normal', label: 'NOTIFY',  icon: Bell, route: '/(main)/notify' },
  { key: 'profile', type: 'normal', label: 'PROFILE', icon: User, route: '/(main)/profile' },
];

export default function TabBar({ activeTab = 'home' }: { activeTab?: TabKey }) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const isCameraActive = activeTab === 'camera';

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, Spacing.lg) }]}>
      <View style={styles.pill}>
        {tabs.map((tab) => {
          if (tab.type === 'center') {
            return (
              <Pressable
                key="camera"
                style={styles.cameraTab}
                onPress={() => {
                  if (isCameraActive) {
                    router.back();
                  } else {
                    router.push('/camera');
                  }
                }}
              >
                <View style={[styles.cameraBtn, isCameraActive && styles.cameraBtnActive]}>
                  <Camera size={22} color={Colors.white} strokeWidth={2} />
                </View>
              </Pressable>
            );
          }

          const isActive = tab.key === activeTab;
          const IconComp = tab.icon;
          return (
            <Pressable
              key={tab.key}
              style={[styles.tab, isActive && styles.activeTab]}
              onPress={() => {
                if (isActive) return; // 同じタブは何もしない

                if (isCameraActive) {
                  // camera は fullScreenModal → まず back() で閉じる
                  router.back();
                  if (tab.key !== 'home') {
                    // home 以外は閉じた後に replace で遷移
                    setTimeout(() => router.replace(tab.route as `/${string}`), 50);
                  }
                } else {
                  // どの画面からでも replace で確実に目的タブへ遷移
                  router.replace(tab.route as `/${string}`);
                }
              }}
            >
              <IconComp
                size={18}
                color={isActive ? Colors.white : Colors.textSecondary}
                strokeWidth={2}
              />
              <Text style={[styles.tabLabel, isActive && styles.activeLabel]}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: Spacing.md,
    paddingHorizontal: 21,
  },
  pill: {
    height: 62,
    borderRadius: 36,
    backgroundColor: Colors.bgCard,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadow.card,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    borderRadius: 32,
    gap: 3,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  tabLabel: {
    fontSize: 9,
    fontWeight: '600',
    color: Colors.textSecondary,
    fontFamily: 'Outfit-SemiBold',
  },
  activeLabel: {
    color: Colors.white,
  },
  cameraTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
  },
  cameraBtn: {
    width: 44,
    height: 44,
    borderRadius: Radius.pill,
    backgroundColor: Colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadow.fab,
  },
  cameraBtnActive: {
    borderWidth: 3,
    borderColor: Colors.primary,
  },
});
