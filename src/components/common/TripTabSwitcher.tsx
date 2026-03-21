import React from 'react';
import { View, Pressable, Text, StyleSheet } from 'react-native';

type Tab = 'timeline' | 'map';

export default function TripTabSwitcher({
  activeTab,
  onTabChange,
}: {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}) {
  return (
    <View style={styles.container}>
      <Pressable
        style={[styles.tab, activeTab === 'timeline' ? styles.activeTab : styles.inactiveTab]}
        onPress={() => onTabChange('timeline')}
      >
        <Text style={[styles.tabText, activeTab === 'timeline' ? styles.activeText : styles.inactiveText]}>
          タイムライン
        </Text>
      </Pressable>
      <Pressable
        style={[styles.tab, activeTab === 'map' ? styles.activeTab : styles.inactiveTab]}
        onPress={() => onTabChange('map')}
      >
        <Text style={[styles.tabText, activeTab === 'map' ? styles.activeText : styles.inactiveText]}>地図</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', paddingHorizontal: 24 },
  tab: { flex: 1, height: 40, alignItems: 'center', justifyContent: 'center' },
  activeTab: { borderBottomWidth: 2, borderBottomColor: '#3D8A5A' },
  inactiveTab: { borderBottomWidth: 1, borderBottomColor: '#E5E4E1' },
  tabText: { fontSize: 14, fontWeight: '600' },
  activeText: { color: '#3D8A5A' },
  inactiveText: { color: '#9C9B99' },
});
