import React, { createContext, useContext, useReducer, useCallback } from 'react';

const ChatContext = createContext();

const initialState = {
  userName: '',
  userLocation: '',
  messages: [],
  analysis: {
    edebiRate: 0,
    deepRate: 0,
    mizahRate: 0,
    maskRate: 0,
    hiddenIntention: '',
    bigFive: {
      openness: 0,
      conscientiousness: 0,
      extraversion: 0,
      agreeableness: 0,
      neuroticism: 0,
    },
  },
  isTyping: false,
  replyTo: null,
};

function chatReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, userName: action.payload.name, userLocation: action.payload.location };
    case 'ADD_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'UPDATE_MESSAGE':
      return {
        ...state,
        messages: state.messages.map((m) =>
          m.id === action.payload.id ? { ...m, ...action.payload.updates } : m
        ),
      };
    case 'SET_TYPING':
      return { ...state, isTyping: action.payload };
    case 'SET_ANALYSIS':
      return { ...state, analysis: { ...state.analysis, ...action.payload } };
    case 'SET_REPLY_TO':
      return { ...state, replyTo: action.payload };
    case 'CLEAR_REPLY':
      return { ...state, replyTo: null };
    default:
      return state;
  }
}

export function ChatProvider({ children }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const setUser = useCallback((name, location) => {
    dispatch({ type: 'SET_USER', payload: { name, location } });
  }, []);

  const addMessage = useCallback((message) => {
    dispatch({ type: 'ADD_MESSAGE', payload: message });
  }, []);

  const updateMessage = useCallback((id, updates) => {
    dispatch({ type: 'UPDATE_MESSAGE', payload: { id, updates } });
  }, []);

  const setTyping = useCallback((typing) => {
    dispatch({ type: 'SET_TYPING', payload: typing });
  }, []);

  const setAnalysis = useCallback((analysis) => {
    dispatch({ type: 'SET_ANALYSIS', payload: analysis });
  }, []);

  const setReplyTo = useCallback((message) => {
    dispatch({ type: 'SET_REPLY_TO', payload: message });
  }, []);

  const clearReply = useCallback(() => {
    dispatch({ type: 'CLEAR_REPLY' });
  }, []);

  return (
    <ChatContext.Provider
      value={{
        ...state,
        setUser,
        addMessage,
        updateMessage,
        setTyping,
        setAnalysis,
        setReplyTo,
        clearReply,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
}
