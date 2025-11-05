import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Hammer, User } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { coldarkDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Message } from '../../contexts/ChatContext';

interface ChatMessageProps {
  message: Message;
  isLast: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLast }) => {
  const messageRef = useRef<HTMLDivElement>(null);
  const isUser = message.role === 'user';

  useEffect(() => {
    if (isLast && messageRef.current) {
      messageRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isLast]);

  return (
    <motion.div
      ref={messageRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`px-4 py-6 ${isUser ? 'bg-gray-50' : 'bg-white'}`}
    >
      <div className="mx-auto flex max-w-4xl">
        <div className="flex-shrink-0">
          {isUser ? (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white shadow-lg">
              <User size={24} />
            </div>
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg">
              <Hammer size={24} />
            </div>
          )}
        </div>
        
        <div className="ml-4 flex-1">
          <div className="text-lg font-medium">
            {isUser ? 'You' : 'Your AI Friend'}
          </div>
          
          <div className="mt-2 prose prose-lg max-w-none">
            <ReactMarkdown
              components={{
                code({ node, inline, className, children, ...props }) {
                  const match = /language-(\w+)/.exec(className || '');
                  return !inline && match ? (
                    <div className="relative rounded-xl overflow-hidden">
                      <div className="absolute top-0 right-0 px-4 py-2 bg-gray-800 text-xs text-gray-400 rounded-bl-xl">
                        {match[1]}
                      </div>
                      <SyntaxHighlighter
                        style={coldarkDark}
                        language={match[1]}
                        PreTag="div"
                        className="!mt-0 !rounded-xl"
                        {...props}
                      >
                        {String(children).replace(/\n$/, '')}
                      </SyntaxHighlighter>
                    </div>
                  ) : (
                    <code className={className} {...props}>
                      {children}
                    </code>
                  );
                },
              }}
            >
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChatMessage;