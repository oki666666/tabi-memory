import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { X, Calendar, MapPin, ImagePlus, Check } from 'lucide-react-native';
import { Colors, Typography, Spacing, Radius, Shadow } from '@/constants/design';
import { useTripStore, makeTrip } from '@/stores/tripStore';

export default function CreateTripScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const addTrip = useTripStore((s) => s.addTrip);

  const [tripName, setTripName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [destination, setDestination] = useState('');
  const [coverUri, setCoverUri] = useState<string | null>(null);

  const handlePickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('権限が必要です', 'フォトライブラリへのアクセスを許可してください。');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });
    if (!result.canceled) {
      setCoverUri(result.assets[0].uri);
    }
  };

  const handleCreate = () => {
    if (!tripName.trim()) {
      Alert.alert('入力エラー', '旅の名前を入力してください。');
      return;
    }
    const newTrip = makeTrip({
      name: tripName.trim(),
      startDate,
      endDate,
      destination,
      coverUri,
    });
    addTrip(newTrip);
    // ホームへ戻り、新しい旅カードが反映される
    router.replace('/(main)');
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <X size={22} color={Colors.textMuted} />
        </Pressable>
        <Text style={styles.headerTitle}>旅の作成</Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Stepper */}
      <View style={styles.stepper}>
        <View style={[styles.stepBar, styles.stepBarActive]} />
        <View style={[styles.stepBar, styles.stepBarInactive]} />
      </View>

      {/* Step Label */}
      <View style={styles.stepLabelContainer}>
        <Text style={styles.stepLabel}>Step 1/2 — 基本情報</Text>
      </View>

      {/* Form */}
      <KeyboardAvoidingView
        style={styles.flex1}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={80}
      >
        <ScrollView
          style={styles.flex1}
          contentContainerStyle={styles.formContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Field: Trip Name */}
          <View style={styles.field}>
            <Text style={styles.label}>
              旅の名前 <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              style={styles.input}
              placeholder="例：京都・奈良旅行"
              placeholderTextColor={Colors.textSecondary}
              value={tripName}
              onChangeText={setTripName}
            />
          </View>

          {/* Date Row */}
          <View style={styles.dateRow}>
            <View style={styles.dateField}>
              <Text style={styles.label}>
                出発日 <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.inputWithIcon}>
                <TextInput
                  style={[styles.input, styles.flex1]}
                  placeholder="例：2025/03/27"
                  value={startDate}
                  onChangeText={setStartDate}
                  placeholderTextColor={Colors.textSecondary}
                />
                <View style={styles.inputIconRight}>
                  <Calendar size={18} color={Colors.textSecondary} />
                </View>
              </View>
            </View>
            <View style={styles.dateField}>
              <Text style={styles.label}>
                帰着日 <Text style={styles.required}>*</Text>
              </Text>
              <View style={styles.inputWithIcon}>
                <TextInput
                  style={[styles.input, styles.flex1]}
                  placeholder="例：2025/03/30"
                  value={endDate}
                  onChangeText={setEndDate}
                  placeholderTextColor={Colors.textSecondary}
                />
                <View style={styles.inputIconRight}>
                  <Calendar size={18} color={Colors.textSecondary} />
                </View>
              </View>
            </View>
          </View>

          {/* Field: Destination */}
          <View style={styles.field}>
            <Text style={styles.label}>行き先</Text>
            <View style={styles.inputWithIcon}>
              <TextInput
                style={[styles.input, styles.flex1]}
                placeholder="例：沖縄、那覇"
                placeholderTextColor={Colors.textSecondary}
                value={destination}
                onChangeText={setDestination}
              />
              <View style={styles.inputIconRight}>
                <MapPin size={18} color={Colors.textSecondary} />
              </View>
            </View>
          </View>

          {/* Field: Cover Image */}
          <View style={styles.field}>
            <Text style={styles.label}>カバー画像</Text>
            <Pressable style={styles.uploadArea} onPress={handlePickImage}>
              <ImagePlus size={32} color={coverUri ? Colors.primary : Colors.textSecondary} />
              <Text style={[styles.uploadText, coverUri && { color: Colors.primary }]}>
                {coverUri ? '画像を変更' : 'タップして画像を選択'}
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Create Button */}
      <View style={[styles.buttonContainer, { paddingBottom: insets.bottom + Spacing.md }]}>
        <Pressable
          style={[styles.nextButton, !tripName.trim() && styles.nextButtonDisabled]}
          onPress={handleCreate}
        >
          <Check size={18} color={Colors.white} strokeWidth={2.5} />
          <Text style={styles.nextButtonText}>旅を作る</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.bgCard,
  },
  flex1: {
    flex: 1,
  },

  /* Header */
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xxl,
  },
  headerTitle: {
    fontSize: Typography.heading,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  headerSpacer: {
    width: 22,
    height: 22,
  },

  /* Stepper */
  stepper: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
    paddingHorizontal: Spacing.xxl,
  },
  stepBar: {
    flex: 1,
    height: 4,
    borderRadius: Radius.pill,
  },
  stepBarActive: {
    backgroundColor: Colors.primary,
  },
  stepBarInactive: {
    backgroundColor: Colors.bgStepInactive,
  },

  /* Step Label */
  stepLabelContainer: {
    paddingHorizontal: Spacing.xxl,
  },
  stepLabel: {
    fontSize: Typography.small,
    fontWeight: Typography.medium,
    color: Colors.textSecondary,
  },

  /* Form */
  formContent: {
    gap: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxl,
  },
  field: {
    gap: Spacing.sm,
  },
  label: {
    fontSize: Typography.caption,
    fontWeight: Typography.bold,
    color: Colors.textPrimary,
  },
  required: {
    color: Colors.primary,
  },
  input: {
    height: 52,
    borderRadius: Radius.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.lg,
    fontSize: Typography.body,
    color: Colors.textPrimary,
  },

  /* Date Row */
  dateRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  dateField: {
    flex: 1,
    gap: Spacing.sm,
  },
  inputWithIcon: {
    position: 'relative',
  },
  inputIconRight: {
    position: 'absolute',
    right: Spacing.lg,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },

  /* Upload Area */
  uploadArea: {
    height: 120,
    borderRadius: Radius.md,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  uploadText: {
    fontSize: Typography.caption,
    color: Colors.textSecondary,
  },

  /* Next Button */
  buttonContainer: {
    paddingHorizontal: Spacing.xxl,
    paddingBottom: Spacing.xxxl,
  },
  nextButton: {
    width: '100%',
    height: 52,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    ...Shadow.fab,
  },
  nextButtonDisabled: {
    opacity: 0.5,
  },
  nextButtonText: {
    fontSize: 16,
    fontWeight: Typography.bold,
    color: Colors.white,
    fontFamily: 'Outfit-SemiBold',
  },
});
