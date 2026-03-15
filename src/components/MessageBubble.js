import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { COLORS } from '../utils/constants';

export default function MessageBubble({ message, onLongPress, isLastBot }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 100,
      friction: 8,
      useNativeDriver: true,
    }).start();
  }, []);

  const isUser = message.isUser;

  return (
    <Animated.View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.botContainer,
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <TouchableOpacity
        onLongPress={() => onLongPress(message)}
        delayLongPress={300}
        activeOpacity={0.8}
        style={[
          styles.bubble,
          isUser ? styles.userBubble : styles.botBubble,
        ]}
      >
        {message.replyTo && (
          <View style={styles.replyContainer}>
            <View style={styles.replyBar} />
            <Text style={styles.replyText} numberOfLines={2}>
              {message.replyTo.text}
            </Text>
          </View>
        )}
        <Text style={[styles.text, isUser ? styles.userText : styles.botText]}>
          {message.text}
        </Text>
        {message.translation && (
          <View style={styles.translationContainer}>
            <View style={styles.translationDivider} />
            <Text style={styles.translationLabel}>Ceviri</Text>
            <Text style={styles.translationText}>{message.translation}</Text>
          </View>
        )}
        <Text style={[styles.time, isUser ? styles.userTime : styles.botTime]}>
          {message.time}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 2,
    marginHorizontal: 12,
    maxWidth: '80%',
  },
  userContainer: {
    alignSelf: 'flex-end',
  },
  botContainer: {
    alignSelf: 'flex-start',
  },
  bubble: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  userBubble: {
    backgroundColor: COLORS.bubbleUser,
    borderBottomRightRadius: 4,
  },
  botBubble: {
    backgroundColor: COLORS.bubbleBot,
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: COLORS.white,
  },
  botText: {
    color: COLORS.text,
  },
  time: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  userTime: {
    color: 'rgba(255,255,255,0.55)',
  },
  botTime: {
    color: COLORS.textMuted,
  },
  replyContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.15)',
    borderRadius: 8,
    padding: 8,
    marginBottom: 6,
    alignItems: 'center',
  },
  replyBar: {
    width: 3,
    height: '100%',
    minHeight: 20,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 2,
    marginRight: 8,
  },
  replyText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.6)',
    flex: 1,
  },
  translationContainer: {
    marginTop: 8,
    paddingTop: 6,
  },
  translationDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginBottom: 6,
  },
  translationLabel: {
    fontSize: 10,
    color: COLORS.primaryLight,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  translationText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.7)',
    fontStyle: 'italic',
    lineHeight: 20,
  },
});
