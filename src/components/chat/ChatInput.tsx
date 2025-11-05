import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, MicOff } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message.trim());
      setMessage('');
      
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    
    if (!isRecording) {
      setTimeout(() => {
        setMessage(prev => prev + " This is a simulated voice input.");
        setIsRecording(false);
      }, 2000);
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-4">
      <form onSubmit={handleSubmit} className="mx-auto max-w-4xl">
        <div className="relative flex items-end rounded-2xl border-2 border-gray-300 bg-white shadow-sm hover:border-primary transition-colors">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything! I'm here to help 😊"
            className="max-h-32 min-h-[2.5rem] flex-1 resize-none rounded-2xl border-0 bg-transparent py-3 pl-4 pr-24 text-lg focus:ring-0"
            disabled={isLoading}
          />
          
          <div className="absolute bottom-2 right-2 flex items-center space-x-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleRecording}
              className={`rounded-full p-2 transition-colors ${
                isRecording
                  ? 'bg-red-100 text-red-500'
                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
              }`}
              aria-label={isRecording ? 'Stop recording' : 'Start voice input'}
            >
              {isRecording ? <MicOff size={24} /> : <Mic size={24} />}
            </motion.button>
            
            <motion.button
              type="submit"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={!message.trim() || isLoading}
              className={`rounded-full p-2 transition-colors ${
                !message.trim() || isLoading
                  ? 'bg-gray-100 text-gray-400'
                  : 'bg-primary text-white'
              }`}
              aria-label="Send message"
            >
              <Send size={24} />
            </motion.button>
          </div>
        </div>
        
        <div className="mt-2 text-center text-sm text-gray-500">
          <span>Don't worry about making mistakes - we're here to learn together! 🌟</span>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;