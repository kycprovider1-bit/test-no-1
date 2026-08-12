import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, CheckCheck, ExternalLink, Headphones, Sparkles } from 'lucide-react';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
}

interface LiveChatProps {
  isOpen: boolean;
  onToggle: () => void;
}

const QUICK_QUESTIONS = [
  '📦 Where is my order?',
  '💳 Payment methods accepted?',
  '🚚 Shipping rates & delivery',
  '💬 Chat on Telegram (@essence_support)',
];

export const LiveChat: React.FC<LiveChatProps> = ({ isOpen, onToggle }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'bot',
      text: '👋 Welcome to ESSENCE Live Support! I am your AI Concierge. How can I assist you with your order, shipping, or payments today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  // Handle ESC key to close chat
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen && e.key === 'Escape') {
        onToggle();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputText;
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let botResponse = "Thank you for contacting ESSENCE. Our team is reviewing your inquiry.";

      const lower = text.toLowerCase();
      const orderMatch = text.match(/#?ESS-?\d+/i) || text.match(/#\d+/);

      if (orderMatch) {
        const orderNum = orderMatch[0].toUpperCase();
        botResponse = `📦 Status for Order ${orderNum}:\n• Status: IN TRANSIT (On the way)\n• Courier: DHL Express Global\n• Est. Delivery: 24-48 hours\n• Destination: Verified Delivery Address\n\nNeed to modify address or request signature on delivery? Chat with us live on Telegram @essence_support.`;
      } else if (lower.includes('telegram') || lower.includes('chat on telegram')) {
        botResponse = "You can connect directly with our live support team on Telegram at @essence_support. Click the button above or visit https://t.me/essence_support for 24/7 priority messaging!";
      } else if (lower.includes('order') || lower.includes('where is my order') || lower.includes('track')) {
        botResponse = "To track your order, please provide your Order Number (e.g. #ESS-8921). You can also check your Order History in your account profile (User icon in top menu)!";
      } else if (lower.includes('payment') || lower.includes('binance') || lower.includes('bybit') || lower.includes('crypto') || lower.includes('bitcoin') || lower.includes('usdt') || lower.includes('eth')) {
        botResponse = "We accept all major cryptocurrencies and Web3 gateways: Bitcoin (BTC), Ethereum (ETH), Tether (USDT TRC20/ERC20), Solana (SOL), USD Coin (USDC), Binance Pay, and Bybit Pay, plus major cards with instant SSL settlement!";
      } else if (lower.includes('shipping') || lower.includes('delivery') || lower.includes('rates')) {
        botResponse = "We offer worldwide express shipping! Orders over $100 receive FREE global shipping. Standard international transit is 3-5 business days.";
      } else {
        botResponse = `Thanks for your inquiry about "${text}". Our support agent is online. You can also chat with us on Telegram @essence_support for instant priority response!`;
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <>
      {/* Floating Widget Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {!isOpen && (
          <div className="hidden sm:flex items-center gap-2 bg-stone-900 dark:bg-stone-800 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg border border-stone-700 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>Live Chat Online</span>
          </div>
        )}

        <button
          onClick={onToggle}
          className="relative group bg-stone-950 dark:bg-white text-white dark:text-stone-950 p-4 rounded-full shadow-2xl border-2 border-stone-800 dark:border-stone-200 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center"
          aria-label="Toggle Live Support Chat"
          title="Open Live Chat Support"
        >
          {isOpen ? (
            <X size={24} />
          ) : (
            <>
              <MessageSquare size={24} />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-stone-950 dark:border-white rounded-full"></span>
            </>
          )}
        </button>
      </div>

      {/* Live Chat Box Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 h-[480px] bg-white dark:bg-stone-900 border-2 border-stone-950 dark:border-stone-700 shadow-2xl rounded-xl flex flex-col overflow-hidden font-sans text-stone-900 dark:text-stone-100 transition-all duration-300">
          {/* Header */}
          <div className="bg-stone-950 dark:bg-black text-white p-4 border-b border-stone-800 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-stone-800 flex items-center justify-center text-white border border-stone-700">
                  <Headphones size={18} className="text-emerald-400" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-stone-950 rounded-full"></span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-black text-xs uppercase tracking-wider text-white">ESSENCE Support</h3>
                  <span className="bg-emerald-500/20 text-emerald-400 text-[8px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest border border-emerald-500/30">
                    LIVE
                  </span>
                </div>
                <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest flex items-center gap-1 mt-0.5">
                  <span>24/7 AI & Agent Concierge</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="https://t.me/essence_support"
                target="_blank"
                rel="noopener noreferrer"
                title="Open directly on Telegram (@essence_support)"
                className="p-1.5 rounded bg-[#229ED9]/20 hover:bg-[#229ED9] text-[#229ED9] hover:text-white transition-colors flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider px-2 border border-[#229ED9]/40"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
                <span className="hidden sm:inline">Telegram</span>
              </a>

              <button
                onClick={onToggle}
                className="p-1.5 text-stone-400 hover:text-white transition-colors"
                title="Close Chat"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-stone-50 dark:bg-stone-900/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] p-3 rounded-lg text-xs font-medium leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-stone-950 dark:bg-stone-100 text-white dark:text-stone-950 rounded-br-none'
                      : 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 border border-stone-200 dark:border-stone-700 rounded-bl-none'
                  }`}
                >
                  {msg.sender === 'bot' && (
                    <div className="flex items-center gap-1 text-[9px] font-black uppercase text-stone-400 mb-1">
                      <Bot size={11} className="text-emerald-500" />
                      <span>ESSENCE Agent</span>
                    </div>
                  )}
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
                <span className="text-[8px] font-mono font-bold uppercase text-stone-400 mt-1 px-1">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-stone-400 text-xs font-bold uppercase tracking-wider p-2">
                <Bot size={14} className="animate-spin text-emerald-500" />
                <span className="text-[10px] animate-pulse">Support agent is typing...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions Chips */}
          <div className="px-3 py-2 bg-stone-100 dark:bg-stone-800/80 border-t border-stone-200 dark:border-stone-800 flex gap-1.5 overflow-x-auto scrollbar-none shrink-0">
            {QUICK_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="whitespace-nowrap text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 bg-white dark:bg-stone-700 text-stone-700 dark:text-stone-200 hover:bg-stone-950 hover:text-white dark:hover:bg-white dark:hover:text-stone-950 border border-stone-200 dark:border-stone-600 transition-colors shrink-0 rounded"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Type your message..."
              className="flex-1 bg-stone-100 dark:bg-stone-800 text-stone-900 dark:text-stone-100 px-3 py-2 text-xs font-medium outline-none focus:ring-1 focus:ring-stone-950 dark:focus:ring-white rounded"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="bg-stone-950 dark:bg-white text-white dark:text-stone-950 p-2 rounded hover:bg-stone-800 dark:hover:bg-stone-200 disabled:opacity-40 transition-colors"
              title="Send Message"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
