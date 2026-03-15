import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  Animated,
  Dimensions,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Haptics from 'expo-haptics';
import { COLORS, TRANSLATE_LANGUAGES } from '../utils/constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function MessageMenu({
  visible,
  message,
  onClose,
  onReply,
  onForward,
  onTranslate,
}) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const [showLanguages, setShowLanguages] = React.useState(false);

  useEffect(() => {
    if (visible) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, tension: 150, friction: 10, useNativeDriver: true }),
      ]).start();
    } else {
      setShowLanguages(false);
      fadeAnim.setValue(0);
      scaleAnim.setValue(0.9);
    }
  }, [visible]);

  const handleClose = () => {
    Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }).start(() => {
      onClose();
    });
  };

  const handleCopy = async () => {
    if (message) {
      await Clipboard.setStringAsync(message.text);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
    handleClose();
  };

  const handleReply = () => {
    if (message) onReply(message);
    handleClose();
  };

  const handleForward = () => {
    if (message) onForward(message);
    handleClose();
  };

  const handleTranslateSelect = (lang) => {
    if (message) onTranslate(message, lang.name);
    setShowLanguages(false);
    handleClose();
  };

  if (!visible || !message) return null;

  const menuItems = [
    { icon: '↩', label: 'Yanitla', action: handleReply },
    { icon: '↗', label: 'Ilet', action: handleForward },
    { icon: '📋', label: 'Kopyala', action: handleCopy },
    { icon: '🌐', label: 'Cevir', action: () => setShowLanguages(true) },
  ];

  return (
    <Modal transparent visible={visible} animationType="none" onRequestClose={handleClose}>
      <TouchableOpacity
        style={styles.overlay}
        activeOpacity={1}
        onPress={handleClose}
      >
        <Animated.View
          style={[
            styles.menuContainer,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {!showLanguages ? (
            <>
              <View style={styles.previewBubble}>
                <Text style={styles.previewText} numberOfLines={3}>
                  {message.text}
                </Text>
              </View>
              <View style={styles.menuItems}>
                {menuItems.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.menuItem,
                      index < menuItems.length - 1 && styles.menuItemBorder,
                    ]}
                    onPress={item.action}
                    activeOpacity={0.6}
                  >
                    <Text style={styles.menuIcon}>{item.icon}</Text>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          ) : (
            <View style={styles.languageList}>
              <Text style={styles.languageTitle}>Hangi dile cevirelim?</Text>
              {TRANSLATE_LANGUAGES.map((lang) => (
                <TouchableOpacity
                  key={lang.code}
                  style={styles.languageItem}
                  onPress={() => handleTranslateSelect(lang)}
                  activeOpacity={0.6}
                >
                  <Text style={styles.languageName}>{lang.name}</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuContainer: {
    width: SCREEN_WIDTH * 0.78,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  previewBubble: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  previewText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },
  menuItems: {
    paddingVertical: 4,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  menuItemBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  menuIcon: {
    fontSize: 18,
    marginRight: 14,
    width: 24,
    textAlign: 'center',
  },
  menuLabel: {
    fontSize: 16,
    color: COLORS.text,
    fontWeight: '500',
  },
  languageList: {
    maxHeight: 400,
  },
  languageTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.textSecondary,
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  languageItem: {
    paddingHorizontal: 18,
    paddingVertical: 13,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  languageName: {
    fontSize: 16,
    color: COLORS.text,
  },
});
