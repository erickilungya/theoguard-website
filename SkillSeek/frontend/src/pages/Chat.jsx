import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import { FaPaperPlane, FaUser, FaPaperclip, FaSmile, FaPhone, FaVideo, FaArrowLeft, FaCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

const Chat = () => {
  const { user } = useAuth();
  const { sendMessage, messages, getConversation, sendTyping, markAsRead } = useChat();
  const [message, setMessage] = useState('');
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    if (selectedUser) {
      const conversation = getConversation(selectedUser.id);
      setChatMessages(conversation);
      markAsRead(selectedUser.id);
    }
  }, [messages, selectedUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/users');
      const filteredUsers = response.data.users?.filter(u => u.id !== user?.id) || [];
      setUsers(filteredUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Could not load users');
    } finally {
      setLoading(false);
    }
  };

  const handleSend = () => {
    if (message.trim() && selectedUser) {
      sendMessage(selectedUser.id, message.trim());
      setMessage('');
      setIsTyping(false);
      sendTyping(selectedUser.id, false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);
    
    if (selectedUser) {
      if (e.target.value.length > 0) {
        if (!isTyping) {
          setIsTyping(true);
          sendTyping(selectedUser.id, true);
        }
        if (typingTimeoutRef.current) {
          clearTimeout(typingTimeoutRef.current);
        }
        typingTimeoutRef.current = setTimeout(() => {
          setIsTyping(false);
          sendTyping(selectedUser.id, false);
        }, 2000);
      } else {
        setIsTyping(false);
        sendTyping(selectedUser.id, false);
      }
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    return date.toLocaleDateString();
  };

  const getInitials = (name) => {
    return name?.charAt(0)?.toUpperCase() || 'U';
  };

  const getColor = (id) => {
    const colors = ['from-blue-400 to-blue-600', 'from-purple-400 to-purple-600', 'from-pink-400 to-pink-600', 'from-green-400 to-green-600', 'from-yellow-400 to-yellow-600', 'from-red-400 to-red-600', 'from-indigo-400 to-indigo-600'];
    const index = id?.charAt(0)?.charCodeAt(0) % colors.length || 0;
    return colors[index];
  };

  const filteredUsers = users.filter(u => 
    u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 py-8">
      <div className="container-custom max-w-6xl">
        <div className="glass-card rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Header */}
          <div className="p-4 border-b border-gray-200/50 bg-white/30 backdrop-blur-sm">
            <h1 className="text-2xl font-extrabold gradient-text flex items-center gap-2">
              💬 Messages
              {selectedUser && (
                <button
                  onClick={() => setSelectedUser(null)}
                  className="md:hidden ml-2 p-2 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <FaArrowLeft />
                </button>
              )}
            </h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 h-[600px]">
            
            {/* Users List - Left Panel */}
            <div className={`${selectedUser ? 'hidden md:block' : 'block'} md:col-span-1 border-r border-gray-200/50 bg-white/20`}>
              <div className="p-4">
                <input
                  type="text"
                  placeholder="Search contacts..."
                  className="input-field py-2 text-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="overflow-y-auto h-[calc(100%-80px)]">
                {filteredUsers.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    <p className="text-4xl mb-2">👀</p>
                    <p>No contacts found</p>
                  </div>
                ) : (
                  filteredUsers.map((u) => (
                    <motion.div
                      key={u.id}
                      whileHover={{ backgroundColor: 'rgba(128, 90, 213, 0.05)' }}
                      onClick={() => setSelectedUser(u)}
                      className={`flex items-center gap-3 p-4 cursor-pointer transition-all hover:bg-purple-50/30 ${
                        selectedUser?.id === u.id ? 'bg-purple-100/50 border-r-4 border-purple-500' : ''
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getColor(u.id)} flex items-center justify-center text-white font-bold text-lg flex-shrink-0`}>
                        {getInitials(u.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 truncate">{u.name}</p>
                        <p className="text-xs text-gray-500 truncate">{u.role} • {u.university || 'No university'}</p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <div className="w-2 h-2 rounded-full bg-green-500 mx-auto mb-1"></div>
                        <span className="text-xs text-gray-400">Online</span>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* Chat Messages - Right Panel */}
            <div className={`${selectedUser ? 'block' : 'hidden md:block'} md:col-span-2 flex flex-col bg-white/30`}>
              
              {selectedUser ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200/50 bg-white/30 backdrop-blur-sm flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${getColor(selectedUser.id)} flex items-center justify-center text-white font-bold text-sm`}>
                        {getInitials(selectedUser.name)}
                      </div>
                      <div>
                        <p className="font-semibold">{selectedUser.name}</p>
                        <p className="text-xs text-gray-500">{selectedUser.role}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                        <FaPhone />
                      </button>
                      <button className="p-2 hover:bg-gray-200 rounded-full transition-colors text-gray-500">
                        <FaVideo />
                      </button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-white/20">
                    {chatMessages.length === 0 ? (
                      <div className="text-center text-gray-500 mt-20">
                        <p className="text-5xl mb-4">💬</p>
                        <p className="text-lg font-semibold">No messages yet</p>
                        <p className="text-sm text-gray-400">Start a conversation with {selectedUser.name}</p>
                      </div>
                    ) : (
                      chatMessages.map((msg, index) => {
                        const isMine = msg.senderId === user?.id;
                        return (
                          <motion.div
                            key={msg.id || index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[70%] p-3 rounded-2xl ${
                                isMine
                                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-br-none shadow-lg shadow-purple-500/20'
                                  : 'bg-white text-gray-700 rounded-bl-none shadow-md'
                              }`}
                            >
                              {!isMine && (
                                <p className="text-xs font-semibold text-purple-600 mb-1">{msg.senderName || selectedUser.name}</p>
                              )}
                              <p className="text-sm break-words">{msg.message}</p>
                              <p className={`text-[10px] mt-1 ${isMine ? 'text-white/70' : 'text-gray-400'}`}>
                                {msg.timestamp ? formatTime(msg.timestamp) : 'Sending...'}
                              </p>
                            </div>
                          </motion.div>
                        );
                      })
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200/50 bg-white/30 backdrop-blur-sm">
                    <div className="flex gap-2 items-end">
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                        <FaPaperclip />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                        <FaSmile />
                      </button>
                      <div className="flex-1 relative">
                        <textarea
                          className="input-field py-2 px-4 resize-none min-h-[40px] max-h-[120px]"
                          placeholder="Type a message..."
                          value={message}
                          onChange={handleTyping}
                          onKeyPress={handleKeyPress}
                          rows={1}
                          style={{ lineHeight: '1.5' }}
                        />
                      </div>
                      <button
                        onClick={handleSend}
                        disabled={!message.trim()}
                        className={`btn-primary py-2 px-4 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                      >
                        <FaPaperPlane />
                        <span className="hidden sm:inline">Send</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-center text-gray-500 p-8">
                  <div>
                    <p className="text-6xl mb-4">👋</p>
                    <p className="text-xl font-semibold">Select a contact</p>
                    <p className="text-sm text-gray-400">Choose someone from the list to start chatting</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Chat;