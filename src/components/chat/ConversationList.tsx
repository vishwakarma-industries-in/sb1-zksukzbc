import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Plus, Trash2 } from 'lucide-react';
import { Conversation } from '../../contexts/ChatContext';

interface ConversationListProps {
  conversations: Conversation[];
  currentConversationId: string | null;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
}

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  currentConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
}) => {
  // Format date to show relative time
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      return 'Today';
    } else if (diffInDays === 1) {
      return 'Yesterday';
    } else if (diffInDays < 7) {
      return `${diffInDays} days ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="flex h-full flex-col border-r border-gray-200">
      <div className="p-4">
        <button
          onClick={onNewConversation}
          className="flex w-full items-center justify-center rounded-lg border border-gray-300 bg-white py-2 px-4 text-sm font-medium hover:bg-gray-50"
        >
          <Plus size={16} className="mr-2" />
          New Chat
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="space-y-1 p-2">
          {conversations.length === 0 ? (
            <div className="px-4 py-6 text-center text-sm text-gray-500">
              No conversations yet
            </div>
          ) : (
            conversations.map((conversation) => (
              <motion.div
                key={conversation.id}
                whileHover={{ scale: 1.01 }}
                className={`group relative flex cursor-pointer rounded-lg px-3 py-2 transition-colors ${
                  currentConversationId === conversation.id
                    ? 'bg-gray-100'
                    : 'hover:bg-gray-50'
                }`}
                onClick={() => onSelectConversation(conversation.id)}
              >
                <div className="mr-3 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-gray-200">
                  <MessageSquare size={16} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {conversation.title}
                  </p>
                  <p className="truncate text-xs text-gray-500">
                    {formatDate(conversation.lastUpdated)}
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteConversation(conversation.id);
                  }}
                  className="ml-2 flex h-6 w-6 items-center justify-center rounded-full opacity-0 transition-opacity group-hover:opacity-100 hover:bg-gray-200"
                  aria-label="Delete conversation"
                >
                  <Trash2 size={14} className="text-gray-500" />
                </button>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ConversationList;