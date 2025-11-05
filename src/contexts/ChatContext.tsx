import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useAuth } from './AuthContext';

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: number;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  lastUpdated: number;
}

interface ChatContextType {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  isLoading: boolean;
  error: string | null;
  startNewConversation: () => void;
  setCurrentConversation: (id: string) => void;
  sendMessage: (content: string) => Promise<void>;
  deleteConversation: (id: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

// Sample AI responses based on message content
const getAIResponse = (message: string): string => {
  // Simple keyword matching for demo purposes
  if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
    return "नमस्ते! I am Vishwakarma AI, the divine architect of AI solutions. How can I assist you today?";
  }
  
  if (message.toLowerCase().includes('code') || message.toLowerCase().includes('javascript') || message.toLowerCase().includes('program')) {
    return "Here's a simple JavaScript function for you:\n\n```javascript\nfunction calculateFactorial(n) {\n  if (n === 0 || n === 1) {\n    return 1;\n  }\n  return n * calculateFactorial(n - 1);\n}\n\nconsole.log(calculateFactorial(5)); // 120\n```\n\nThis is a recursive function that calculates the factorial of a number. Would you like me to explain how it works?";
  }
  
  if (message.toLowerCase().includes('vishwakarma')) {
    return "In Hindu mythology, Vishwakarma is the divine architect who crafted many of the weapons for the gods. I'm named after him to symbolize the creative power of AI to build and design solutions for you. How can I help craft something for you today?";
  }

  if (message.toLowerCase().includes('hindi')) {
    return "मैं हिंदी में भी बात कर सकता हूँ। आपकी क्या सहायता कर सकता हूँ?";
  }

  // Default response
  return "I understand your message. As Vishwakarma AI, I'm here to help with coding, writing, and knowledge queries. What specific assistance do you need?";
};

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversation, setCurrentConversationState] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load conversations from localStorage when user changes
  useEffect(() => {
    if (user) {
      const savedConversations = localStorage.getItem(`vishwakarma_conversations_${user.id}`);
      if (savedConversations) {
        const parsedConversations = JSON.parse(savedConversations);
        setConversations(parsedConversations);
        
        // Set the most recent conversation as current if no current conversation is set
        if (!currentConversation && parsedConversations.length > 0) {
          const mostRecent = [...parsedConversations].sort((a, b) => b.lastUpdated - a.lastUpdated)[0];
          setCurrentConversationState(mostRecent);
        }
      }
    } else {
      setConversations([]);
      setCurrentConversationState(null);
    }
  }, [user]);

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (user && conversations.length > 0) {
      localStorage.setItem(`vishwakarma_conversations_${user.id}`, JSON.stringify(conversations));
    }
  }, [user, conversations]);

  const startNewConversation = () => {
    const newConversation: Conversation = {
      id: uuidv4(),
      title: 'New Conversation',
      messages: [],
      lastUpdated: Date.now(),
    };
    
    setConversations([newConversation, ...conversations]);
    setCurrentConversationState(newConversation);
  };

  const setCurrentConversation = (id: string) => {
    const conversation = conversations.find((c) => c.id === id);
    if (conversation) {
      setCurrentConversationState(conversation);
    }
  };

  const sendMessage = async (content: string) => {
    if (!currentConversation) {
      startNewConversation();
    }
    
    setIsLoading(true);
    setError(null);

    try {
      // Create user message
      const userMessage: Message = {
        id: uuidv4(),
        content,
        role: 'user',
        timestamp: Date.now(),
      };

      // Update current conversation with user message
      const updatedConversation = {
        ...currentConversation!,
        messages: [...currentConversation!.messages, userMessage],
        lastUpdated: Date.now(),
      };

      // Set a default title based on the first user message if it's a new conversation
      if (updatedConversation.messages.length === 1) {
        updatedConversation.title = content.length > 30
          ? content.substring(0, 30) + '...'
          : content;
      }

      // Update conversations list
      const updatedConversations = conversations.map((c) =>
        c.id === updatedConversation.id ? updatedConversation : c
      );
      
      setConversations(updatedConversations);
      setCurrentConversationState(updatedConversation);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Generate AI response
      const aiResponse = getAIResponse(content);
      
      // Create assistant message
      const assistantMessage: Message = {
        id: uuidv4(),
        content: aiResponse,
        role: 'assistant',
        timestamp: Date.now(),
      };

      // Update current conversation with assistant message
      const finalConversation = {
        ...updatedConversation,
        messages: [...updatedConversation.messages, assistantMessage],
        lastUpdated: Date.now(),
      };

      // Update conversations list again
      const finalConversations = updatedConversations.map((c) =>
        c.id === finalConversation.id ? finalConversation : c
      );
      
      setConversations(finalConversations);
      setCurrentConversationState(finalConversation);
      
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteConversation = (id: string) => {
    const updatedConversations = conversations.filter((c) => c.id !== id);
    setConversations(updatedConversations);
    
    // If the deleted conversation was the current one, set the most recent as current
    if (currentConversation?.id === id) {
      if (updatedConversations.length > 0) {
        const mostRecent = [...updatedConversations].sort((a, b) => b.lastUpdated - a.lastUpdated)[0];
        setCurrentConversationState(mostRecent);
      } else {
        setCurrentConversationState(null);
      }
    }
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        currentConversation,
        isLoading,
        error,
        startNewConversation,
        setCurrentConversation,
        sendMessage,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};