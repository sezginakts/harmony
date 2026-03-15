import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Animated,
  Dimensions,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { COLORS, RATE_COLORS } from '../utils/constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function RateBar({ label, value, color, delay = 0 }) {
  const widthAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(widthAnim, {
      toValue: value,
      duration: 1000,
      delay,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const barWidth = widthAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.rateItem}>
      <View style={styles.rateHeader}>
        <Text style={styles.rateLabel}>{label}</Text>
        <Text style={[styles.rateValue, { color }]}>{Math.round(value)}</Text>
      </View>
      <View style={styles.rateTrack}>
        <Animated.View
          style={[
            styles.rateBar,
            { width: barWidth, backgroundColor: color },
          ]}
        />
      </View>
    </View>
  );
}

export default function AnalysisPanel({ visible, analysis, onClose }) {
  const slideAnim = useRef(new Animated.Value(SCREEN_WIDTH)).current;

  useEffect(() => {
    Animated.spring(slideAnim, {
      toValue: visible ? 0 : SCREEN_WIDTH,
      tension: 65,
      friction: 11,
      useNativeDriver: true,
    }).start();
  }, [visible]);

  if (!visible) return null;

  const rates = [
    { label: 'Edebi', value: analysis.edebiRate, color: RATE_COLORS.edebi, desc: 'Sanat ve edebiyat becerisi' },
    { label: 'Derinlik', value: analysis.deepRate, color: RATE_COLORS.deep, desc: 'Dusunce derinligi' },
    { label: 'Mizah', value: analysis.mizahRate, color: RATE_COLORS.mizah, desc: 'Mizahi yon' },
    { label: 'Maske', value: analysis.maskRate, color: RATE_COLORS.mask, desc: 'Samimiyet seviyesi' },
  ];

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={onClose}>
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={onClose}
      >
        <Animated.View
          style={[
            styles.panel,
            { transform: [{ translateX: slideAnim }] },
          ]}
        >
          <TouchableOpacity activeOpacity={1}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <View style={styles.header}>
                <Text style={styles.title}>Analiz</Text>
                <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
                  <Text style={styles.closeText}>✕</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Kisilik Profili</Text>
                {rates.map((rate, i) => (
                  <View key={rate.label}>
                    <RateBar
                      label={rate.label}
                      value={rate.value}
                      color={rate.color}
                      delay={i * 150}
                    />
                    <Text style={styles.rateDesc}>{rate.desc}</Text>
                  </View>
                ))}
              </View>

              {analysis.hiddenIntention ? (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Gizli Niyet Analizi</Text>
                  <View style={styles.intentionBox}>
                    <View style={styles.intentionBar} />
                    <Text style={styles.intentionText}>
                      {analysis.hiddenIntention}
                    </Text>
                  </View>
                </View>
              ) : null}

              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Genel Durum</Text>
                <Text style={styles.infoText}>
                  Analiz, sohbet ilerledikce daha dogrulanir. En az 4-5 mesaj sonrasi sonuclar anlamli hale gelir.
                </Text>
              </View>

              <View style={{ height: 40 }} />
            </ScrollView>
          </TouchableOpacity>
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
    flexDirection: 'row',
  },
  panel: {
    width: SCREEN_WIDTH * 0.82,
    height: '100%',
    backgroundColor: COLORS.bg,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.border,
    paddingTop: 60,
    paddingHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: -4, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: COLORS.text,
  },
  closeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: 16,
  },
  rateItem: {
    marginBottom: 6,
  },
  rateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  rateLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
  },
  rateValue: {
    fontSize: 18,
    fontWeight: '700',
  },
  rateTrack: {
    height: 6,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  rateBar: {
    height: '100%',
    borderRadius: 3,
  },
  rateDesc: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginTop: 4,
    marginBottom: 12,
  },
  intentionBox: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  intentionBar: {
    width: 3,
    backgroundColor: COLORS.danger,
    borderRadius: 2,
    marginRight: 12,
  },
  intentionText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textSecondary,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
  },
});
