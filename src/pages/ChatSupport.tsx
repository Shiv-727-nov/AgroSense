import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Mic, 
  Camera, 
  Image as ImageIcon, 
  Bot, 
  User,
  Clock,
  Phone,
  Video,
  AlertCircle,
  Wifi,
  WifiOff
} from 'lucide-react';
import { chatService, type ChatAPIResponse } from '../services/chatService';
import { useApp } from '../hooks/useApp';

interface Message {
  id: string;
  type: 'user' | 'bot' | 'system';
  content: string;
  timestamp: Date;
  hasImage?: boolean;
  imageUrl?: string;
  confidence?: number;
  suggestions?: string[];
  error?: boolean;
  isLoading?: boolean;
}

const ChatSupportPage: React.FC = () => {
  const { state } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      content: 'Hello! I\'m your agricultural assistant powered by AI. How can I help you today? You can ask me about crop recommendations, farming techniques, or upload images of your crops for analysis.',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [messageCounter, setMessageCounter] = useState(2); // Start from 2 since we have initial message with id '1'
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const addMessage = (message: Omit<Message, 'id' | 'timestamp'>) => {
    const newMessage: Message = {
      ...message,
      id: messageCounter.toString(),
      timestamp: new Date()
    };
    console.log('Adding new message:', newMessage);
    setMessages(prev => [...prev, newMessage]);
    setMessageCounter(prev => prev + 1);
    return newMessage.id;
  };

  const updateMessage = (id: string, updates: Partial<Message>) => {
    console.log('Updating message with ID:', id, 'Updates:', updates);
    setMessages(prev => prev.map(msg => {
      if (msg.id === id) {
        console.log('Found message to update:', msg);
        return { ...msg, ...updates };
      }
      return msg;
    }));
  };

  const handleAPIResponse = async (userMessage: string, imageFile?: File) => {
    setIsTyping(true);
    setApiError(null);

    // Add loading message
    const loadingMessageId = addMessage({
      type: 'bot',
      content: 'Thinking...',
      isLoading: true
    });

    try {
      let response: ChatAPIResponse;

      if (imageFile) {
        // Handle image analysis
        response = await chatService.analyzeImage(imageFile, userMessage);
      } else {
        // Handle text message
        response = await chatService.sendMessage({
          message: userMessage,
          context: 'agriculture',
        });
      }

      // Update loading message with actual response
      updateMessage(loadingMessageId, {
        content: response.message,
        confidence: response.confidence,
        suggestions: response.suggestions,
        isLoading: false
      });

      // Add image analysis details if available
      if (response.imageAnalysis) {
        const analysisDetails = [
          response.imageAnalysis.cropType && `Crop Type: ${response.imageAnalysis.cropType}`,
          response.imageAnalysis.healthStatus && `Health Status: ${response.imageAnalysis.healthStatus}`,
          response.imageAnalysis.issues?.length && `Issues: ${response.imageAnalysis.issues.join(', ')}`,
          response.imageAnalysis.recommendations?.length && `Recommendations: ${response.imageAnalysis.recommendations.join(', ')}`
        ].filter(Boolean).join('\n');

        if (analysisDetails) {
          addMessage({
            type: 'bot',
            content: `Analysis Details:\n${analysisDetails}`
          });
        }
      }

    } catch (error) {
      console.error('API Error:', error);
      
      // Fallback to offline response
      if (!state.isOnline) {
        try {
          const offlineResponse = await chatService.getOfflineResponse(userMessage);
          updateMessage(loadingMessageId, {
            content: `🔌 Offline Mode: ${offlineResponse.message}`,
            suggestions: offlineResponse.suggestions,
            isLoading: false
          });
        } catch (offlineError) {
          console.error('Offline response error:', offlineError);
          updateMessage(loadingMessageId, {
            content: 'Sorry, I\'m having trouble responding right now. Please try again later.',
            error: true,
            isLoading: false
          });
        }
      } else {
        // Show error message
        const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
        setApiError(errorMessage);
        
        updateMessage(loadingMessageId, {
          content: 'Sorry, I encountered an error while processing your request. Please try again.',
          error: true,
          isLoading: false
        });
      }
    } finally {
      setIsTyping(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    addMessage({
      type: 'user',
      content: inputMessage
    });

    const messageToSend = inputMessage;
    setInputMessage('');
    
    await handleAPIResponse(messageToSend);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const imageUrl = URL.createObjectURL(file);
    
    // Add user message with image
    addMessage({
      type: 'user',
      content: 'I\'ve uploaded an image for analysis.',
      hasImage: true,
      imageUrl
    });
    
    // Process image with API
    await handleAPIResponse('Please analyze this image', file);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In a real app, you would implement voice recording here
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInputMessage('This is a simulated voice message about crop issues.');
      }, 3000);
    }
  };

  const quickActions = [
    'How do I identify crop diseases?',
    'Best fertilizers for vegetables',
    'When to plant rice?',
    'Organic pest control methods',
    'Soil preparation tips',
    'Irrigation scheduling advice'
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Agricultural Chat Support
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Get instant help with your farming questions through AI-powered chat, voice, and image analysis.
          </p>
        </div>

        {/* API Status */}
        {apiError && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
            <span className="text-red-800 dark:text-red-300">API Error: {apiError}</span>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          {/* Chat Header */}
          <div className="bg-primary-600 text-white p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">AgriBot Assistant</h3>
                  <div className="flex items-center space-x-2">
                    {state.isOnline ? (
                      <>
                        <Wifi className="h-4 w-4 text-primary-100" />
                        <span className="text-sm text-primary-100">Online • Ready to help</span>
                      </>
                    ) : (
                      <>
                        <WifiOff className="h-4 w-4 text-yellow-300" />
                        <span className="text-sm text-yellow-300">Offline • Limited functionality</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <button className="p-2 hover:bg-primary-500 rounded-lg transition-colors">
                  <Phone className="h-5 w-5" />
                </button>
                <button className="p-2 hover:bg-primary-500 rounded-lg transition-colors">
                  <Video className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="h-96 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-2 max-w-xs lg:max-w-md ${
                  message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === 'user' 
                      ? 'bg-primary-600 text-white' 
                      : message.error 
                        ? 'bg-red-200 text-red-600 dark:bg-red-800 dark:text-red-200'
                        : 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                  }`}>
                    {message.type === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                  </div>
                  
                  <div className={`rounded-lg p-3 ${
                    message.type === 'user' 
                      ? 'bg-primary-600 text-white' 
                      : message.error
                        ? 'bg-red-50 text-red-900 border border-red-200 dark:bg-red-900/20 dark:text-red-100 dark:border-red-800'
                        : 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-100'
                  }`}>
                    {message.hasImage && message.imageUrl && (
                      <img 
                        src={message.imageUrl} 
                        alt="Uploaded" 
                        className="w-48 h-32 object-cover rounded-lg mb-2"
                      />
                    )}
                    
                    {message.isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-600"></div>
                        <span className="text-sm">Processing...</span>
                      </div>
                    ) : (
                      <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                    )}
                    
                    {message.confidence && (
                      <div className="mt-2 text-xs opacity-70">
                        Confidence: {Math.round(message.confidence * 100)}%
                      </div>
                    )}
                    
                    {message.suggestions && message.suggestions.length > 0 && (
                      <div className="mt-2 space-y-1">
                        <p className="text-xs opacity-70">Suggestions:</p>
                        {message.suggestions.map((suggestion, index) => (
                          <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="block text-xs bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 px-2 py-1 rounded hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-colors"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                    
                    <div className="flex items-center mt-2 space-x-1">
                      <Clock className="h-3 w-3 opacity-70" />
                      <span className="text-xs opacity-70">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-2 max-w-xs">
                  <div className="w-8 h-8 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-gray-600 dark:text-gray-300" />
                  </div>
                  <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Quick questions:</p>
            <div className="flex flex-wrap gap-2">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={() => setInputMessage(action)}
                  className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 dark:border-gray-700 p-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                disabled={!state.isOnline}
              >
                <ImageIcon className="h-5 w-5" />
              </button>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                disabled={!state.isOnline}
              >
                <Camera className="h-5 w-5" />
              </button>
              
              <button
                onClick={toggleRecording}
                className={`p-2 rounded-lg transition-colors ${
                  isRecording 
                    ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-gray-700'
                }`}
                disabled={!state.isOnline}
              >
                <Mic className="h-5 w-5" />
              </button>
              
              <div className="flex-1 relative">
                <textarea
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={state.isOnline ? "Type your message or ask about farming..." : "Limited functionality while offline"}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
                  rows={1}
                  disabled={isTyping}
                />
              </div>
              
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
            
            {isRecording && (
              <div className="mt-2 flex items-center space-x-2 text-red-600 dark:text-red-400">
                <div className="w-2 h-2 bg-red-600 dark:bg-red-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Recording... Tap the mic to stop</span>
              </div>
            )}
          </div>
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>
    </div>
  );
};

export default ChatSupportPage;
