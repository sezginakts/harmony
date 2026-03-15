import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  Alert,
  Share,
  Keyboard,
} from 'react-native';
import { COLORS } from '../utils/constants';
import { useChat } from '../context/ChatContext';
import { sendMessage } from '../services/deepseek';
import { translateText } from '../services/deepseek';
import { analyzeConversation } from '../services/analysis';
import MessageBubble from '../components/MessageBubble';
import MessageInput from '../components/MessageInput';
import MessageMenu from '../components/MessageMenu';
import AnalysisPanel from '../components/AnalysisPanel';
import TypingIndicator from '../components/TypingIndicator';

export default function ChatScreen() {
  const {
    userName,
    userLocation,
    messages,
    analysis,
    isTyping,
    replyTo,
    addMessage,
    updateMessage,
    setTyping,
    setAnalysis,
    setReplyTo,
    clearReply,
  } = useChat();

  const [menuVisible, setMenuVisible] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [analysisVisible, setAnalysisVisible] = useState(false);
  const flatListRef = useRef(null);
  const messageCountRef = useRef(0);

  useEffect(() => {
    if (messages.length === 0) {
      const greeting = {
        id: Date.now().toString(),
        text: `Merhaba ${userName}! Ben Harmony. ${userLocation} guzel yerdir, anlat bakalim, nasil gidiyor?`,
        isUser: false,
        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        timestamp: Date.now(),
      };
      addMessage(greeting);
    }
  }, []);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, []);

  const handleSend = useCallback(
    async (text) => {
      const userMsg = {
        id: Date.now().toString(),
        text,
        isUser: true,
        time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
        timestamp: Date.now(),
        replyTo: replyTo || null,
      };

      addMessage(userMsg);
      clearReply();
      scrollToBottom();
      setTyping(true);

      try {
        const allMessages = [...messages, userMsg];
        const response = await sendMessage(allMessages, userName, userLocation);

        const botMsg = {
          id: (Date.now() + 1).toString(),
          text: response,
          isUser: false,
          time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          timestamp: Date.now(),
        };

        addMessage(botMsg);
        scrollToBottom();

        messageCountRef.current += 1;
        if (messageCountRef.current % 3 === 0) {
          const updatedMessages = [...allMessages, botMsg];
          const newAnalysis = await analyzeConversation(updatedMessages);
          if (newAnalysis) {
            setAnalysis(newAnalysis);
          }
        }
      } catch (error) {
        const errorMsg = {
          id: (Date.now() + 1).toString(),
          text: 'Bir sorun olustu, tekrar dener misin?',
          isUser: false,
          time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          timestamp: Date.now(),
        };
        addMessage(errorMsg);
        scrollToBottom();
      } finally {
        setTyping(false);
      }
    },
    [messages, userName, userLocation, replyTo]
  );

  const handleLongPress = useCallback((message) => {
    Keyboard.dismiss();
    setSelectedMessage(message);
    setMenuVisible(true);
  }, []);

  const handleReply = useCallback((message) => {
    setReplyTo(message);
  }, []);

  const handleForward = useCallback(async (message) => {
    try {
      await Share.share({ message: message.text });
    } catch (e) {
      // user cancelled
    }
  }, []);

  const handleTranslate = useCallback(
    async (message, targetLang) => {
      try {
        const translated = await translateText(message.text, targetLang);
        updateMessage(message.id, { translation: translated });
      } catch (e) {
        Alert.alert('Hata', 'Ceviri yapilamadi, tekrar dene.');
      }
    },
    [updateMessage]
  );

  const renderMessage = useCallback(
    ({ item, index }) => (
      <MessageBubble
        message={item}
        onLongPress={handleLongPress}
        isLastBot={!item.isUser && index === messages.length - 1}
      />
    ),
    [messages.length, handleLongPress]
  );

  const keyExtractor = useCallback((item) => item.id, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>H</Text>
          </View>
          <View>
            <Text style={styles.headerTitle}>Harmony</Text>
            {isTyping ? (
              <Text style={styles.headerStatus}>yaziyor...</Text>
            ) : (
              <Text style={styles.headerStatus}>cevrimici</Text>
            )}
          </View>
        </View>
        <TouchableOpacity
          style={styles.analysisBtn}
          onPress={() => setAnalysisVisible(true)}
          activeOpacity={0.7}
        >
          <Text style={styles.analysisBtnText}>◉</Text>
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        style={styles.chatArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={keyExtractor}
          style={styles.messageList}
          contentContainerStyle={styles.messageListContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={scrollToBottom}
          keyboardDismissMode="interactive"
          keyboardShouldPersistTaps="handled"
          ListFooterComponent={isTyping ? <TypingIndicator /> : null}
        />

        <MessageInput
          onSend={handleSend}
          replyTo={replyTo}
          onCancelReply={clearReply}
          isTyping={isTyping}
        />
      </KeyboardAvoidingView>

      <MessageMenu
        visible={menuVisible}
        message={selectedMessage}
        onClose={() => setMenuVisible(false)}
        onReply={handleReply}
        onForward={handleForward}
        onTranslate={handleTranslate}
      />

      <AnalysisPanel
        visible={analysisVisible}
        analysis={analysis}
        onClose={() => setAnalysisVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: Platform.OS === 'ios' ? 56 : 40,
    paddingBottom: 12,
    paddingHorizontal: 16,
    backgroundColor: COLORS.surface,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.white,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
  },
  headerStatus: {
    fontSize: 13,
    color: COLORS.success,
    marginTop: 1,
  },
  analysisBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surfaceLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  analysisBtnText: {
    fontSize: 20,
    color: COLORS.primaryLight,
  },
  chatArea: {
    flex: 1,
  },
  messageList: {
    flex: 1,
  },
  messageListContent: {
    paddingTop: 12,
    paddingBottom: 8,
  },
});
