import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/design';

type DayHeaderProps = {
  day: number;
  date: string;
  dayOfWeek: string;
};

export default function DayHeader({ day, date, dayOfWeek }: DayHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.line} />
      <Text style={styles.label}>
        {day}日目 {date}（{dayOfWeek}）
      </Text>
      <View style={styles.line} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textSecondary,
  },
});
