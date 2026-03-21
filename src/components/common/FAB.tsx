import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { Camera, Plus } from 'lucide-react-native';
import { Colors, Shadow, Spacing, Radius, Typography, TAB_BAR_HEIGHT } from '@/constants/design';

type FABProps = {
  variant: 'camera' | 'create';
  onPress: () => void;
};

export default function FAB({ variant, onPress }: FABProps) {
  return (
    <Pressable style={styles.fab} onPress={onPress}>
      {variant === 'camera' ? (
        <Camera size={20} color={Colors.white} strokeWidth={2} />
      ) : (
        <View style={styles.row}>
          <Plus size={18} color={Colors.white} strokeWidth={2.5} />
          <Text style={styles.text}>旅を作る</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: TAB_BAR_HEIGHT + Spacing.lg,
    alignSelf: 'center',
    backgroundColor: Colors.primary,
    borderRadius: Radius.pill,
    paddingVertical: 14,
    paddingHorizontal: Spacing.xxxl,
    flexDirection: 'row',
    alignItems: 'center',
    ...Shadow.fab,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  text: {
    color: Colors.white,
    fontSize: Typography.caption,
    fontWeight: Typography.bold,
    fontFamily: 'Outfit-SemiBold',
  },
});
