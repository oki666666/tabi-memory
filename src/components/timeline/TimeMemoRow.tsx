import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock } from 'lucide-react-native';
import { Colors, Radius } from '@/constants/design';

type TimeMemoRowProps = {
  time: string;
  text: string;
};

export default function TimeMemoRow({ time, text }: TimeMemoRowProps) {
  return (
    <View style={styles.container}>
      <Clock size={14} color={Colors.textSecondary} strokeWidth={2} />
      <Text style={styles.text}>
        {time} {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderRadius: Radius.sm,
    backgroundColor: Colors.bgCard,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  text: {
    fontSize: 13,
    color: Colors.textMuted,
    flex: 1,
  },
});
