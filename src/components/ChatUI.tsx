import React, { useRef, useEffect } from 'react';
import { useChat } from '../hooks/useChat';

export function ChatUI() {
  const { history, message, setMessage, loading, sendMessage } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(message);
  };

  return (
    <div className="flex items-center justify-center h-screen w-full bg-slate-100 dark:bg-slate-950 p-0 sm:p-4 md:p-8 transition-colors duration-300 font-sans">
      
      {/* Main App Window */}
      <div className="flex flex-col w-full max-w-4xl h-full bg-white dark:bg-slate-900 sm:rounded-[2rem] shadow-2xl overflow-hidden border-0 sm:border border-slate-200 dark:border-slate-800 transition-colors duration-300">
        
        {/* Header */}
        <header className="flex items-center px-6 py-4 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800/60 z-10 shrink-0 transition-colors duration-300">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-600 dark:text-teal-400 mr-4 shadow-sm">
            <i className="bi bi-robot text-2xl"></i>
          </div>
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">Technyks AI</h1>
            <p className="text-sm text-teal-600 dark:text-teal-500 font-medium flex items-center gap-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse"></span> Online
            </p>
          </div>
          {/* Header Action Icons Removed as Requested */}
        </header>

        {/* Chat Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 bg-slate-50/50 dark:bg-[#0F172A] relative transition-colors duration-300 scroll-smooth">
          {history.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-white dark:bg-slate-800 shadow-sm flex items-center justify-center mb-5 text-teal-500 dark:text-teal-400">
                <i className="bi bi-chat-dots-fill text-4xl"></i>
              </div>
              <p className="text-slate-800 dark:text-slate-200 text-xl font-semibold mb-2">Welcome to Technyks AI</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs leading-relaxed">
                Send a message to start chatting. I'm here to help you with anything!
              </p>
            </div>
          )}
          
          {history.map((msg) => (
            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] sm:max-w-[70%] px-4 py-3 shadow-sm flex flex-col ${
                msg.sender === 'user' 
                  ? 'bg-teal-600 text-white rounded-2xl rounded-tr-sm' 
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-2xl rounded-tl-sm border border-slate-100 dark:border-slate-700/50'
              }`}>
                <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{msg.text}</p>
                <span className={`text-[10px] mt-1 self-end ${msg.sender === 'user' ? 'text-teal-100' : 'text-slate-400'} opacity-80 font-medium`}>
                  Now
                </span>
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex justify-start">
              <div className="max-w-[85%] sm:max-w-[70%] rounded-2xl rounded-tl-sm p-4 shadow-sm bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 transition-colors duration-300">
                <div className="flex items-center space-x-1.5 h-6">
                  <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        {/* Input Footer */}
        <footer className="p-4 sm:px-6 sm:py-5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800/60 shrink-0 transition-colors duration-300 pb-safe">
          <form onSubmit={handleSubmit} className="flex items-end space-x-3">
            {/* Paperclip Icon Removed */}
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={loading}
                placeholder="Type a message..."
                className="w-full py-4 pl-5 pr-4 mb-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50 disabled:opacity-50 transition-colors duration-300"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="flex items-center justify-center w-14 h-14 rounded-full bg-teal-600 hover:bg-teal-700 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-md flex-shrink-0 hover:shadow-lg active:scale-95 mb-0.5"
            >
              <i className="bi bi-send-fill text-lg ml-1"></i>
            </button>
          </form>
        </footer>
        
      </div>
    </div>
  );
}
