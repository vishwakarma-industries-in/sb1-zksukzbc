import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useChat } from '../contexts/ChatContext';
import ChatInput from '../components/chat/ChatInput';
import ChatMessage from '../components/chat/ChatMessage';
import ConversationList from '../components/chat/ConversationList';
import { Hammer } from 'lucide-react';

const ChatPage: React.FC = () => {
  const {
    conversations,
    currentConversation,
    isLoading,
    startNewConversation,
    setCurrentConversation,
    sendMessage,
    deleteConversation,
  } = useChat();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentConversation?.messages]);

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      {/* Sidebar with conversation list */}
      <div className="hidden w-80 flex-shrink-0 md:block">
        <ConversationList
          conversations={conversations}
          currentConversationId={currentConversation?.id || null}
          onSelectConversation={setCurrentConversation}
          onNewConversation={startNewConversation}
          onDeleteConversation={deleteConversation}
        />
      </div>
      
      {/* Main chat area */}
      <div className="flex flex-1 flex-col">
        {/* Chat header */}
        <div className="flex items-center justify-between border-b border-gray-200 bg-white p-4">
          <div className="flex items-center">
            <Hammer size={20} className="mr-2 text-primary" />
            <h1 className="text-lg font-semibold">
              {currentConversation
                ? currentConversation.title
                : 'New Conversation'}
            </h1>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => {
                // This would toggle a mobile sidebar in a real implementation
                alert('Mobile sidebar would open here');
              }}
              className="rounded-lg p-2 hover:bg-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Messages area */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          {currentConversation && currentConversation.messages.length > 0 ? (
            <div>
              {currentConversation.messages.map((message, index) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                  isLast={index === currentConversation.messages.length - 1}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex h-full flex-col items-center justify-center p-4 text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Hammer size={32} className="text-primary" />
              </div>
              <h2 className="mb-2 text-2xl font-semibold">
                Welcome to Vishwakarma AI
              </h2>
              <p className="mb-6 max-w-md text-gray-600">
                The divine architect of AI solutions is ready to assist you with coding, writing, and knowledge queries. How can I help you today?
              </p>
              <div className="grid max-w-lg gap-3 sm:grid-cols-2">
                <button
                  onClick={() => sendMessage("How can you help me with coding?")}
                  className="rounded-lg bg-gray-100 p-3 text-left hover:bg-gray-200"
                >
                  <p className="font-medium">Coding assistance</p>
                  <p className="text-sm text-gray-600">
                    Help with programming and algorithms
                  </p>
                </button>
                <button
                  onClick={() => sendMessage("Can you help improve my writing?")}
                  className="rounded-lg bg-gray-100 p-3 text-left hover:bg-gray-200"
                >
                  <p className="font-medium">Writing help</p>
                  <p className="text-sm text-gray-600">
                    Grammar, style, and content assistance
                  </p>
                </button>
                <button
                  onClick={() => sendMessage("Tell me about Vishwakarma in Hindu mythology.")}
                  className="rounded-lg bg-gray-100 p-3 text-left hover:bg-gray-200"
                >
                  <p className="font-medium">Knowledge questions</p>
                  <p className="text-sm text-gray-600">
                    Get information and explanations
                  </p>
                </button>
                <button
                  onClick={() => sendMessage("हिंदी में बात करें")}
                  className="rounded-lg bg-gray-100 p-3 text-left hover:bg-gray-200"
                >
                  <p className="font-medium">हिंदी में बात करें</p>
                  <p className="text-sm text-gray-600">
                    Try multi-language support
                  </p>
                </button>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input area */}
        <ChatInput onSendMessage={sendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default ChatPage;