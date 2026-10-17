import { useState } from 'react';
import { Bot, X, Send } from 'lucide-react';
import { sendMessageToBot } from '@/services/chatService';
import ReactMarkdown from "react-markdown";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! My friends, how I can make finance easier for you?", sender: "bot" }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = async() => {
    if (!input.trim()) return;
    
    const userMsg = { text: input, sender: "user" };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    const botResponse = await sendMessageToBot(input);

    
    const botReply = { text: botResponse, sender: "bot" };
    setMessages(prev => [...prev, botReply]);
    setIsTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      
      <div className="fixed bottom-6 right-6 z-50 group">
        <button
          onClick={toggleChat}
          className="w-16 h-16 rounded-full bg-purple-400 text-white flex items-center justify-center shadow-lg hover:bg-purple-500 transition duration-300 relative"
        >
          <Bot className="w-7 h-7" />
          <span className="absolute bottom-20 bg-black text-white text-xs px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Need help?
          </span>
        </button>
      </div>

      
      <div
        className={`fixed bottom-24 right-6 w-80 h-[500px] bg-purple-200 rounded-xl shadow-xl z-50 flex flex-col justify-between transition-transform duration-500 transform ${
          isOpen ? 'translate-y-0' : 'translate-y-[150%]'
        }`}
      >
        
        <div className="bg-purple-600 text-white px-4 py-2 rounded-t-xl flex justify-between items-center">
          <h3 className="font-semibold text-lg">Ms. FINICIA</h3>
          <button onClick={toggleChat}>
            <X className="w-5 h-5" />
          </button>
        </div>

        
        <div className="flex-1 p-4 space-y-2 overflow-y-auto">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`max-w-[75%] px-4 py-2 rounded-lg shadow text-sm ${
                msg.sender === "bot"
                  ? "bg-white text-black self-start"
                  : "bg-purple-500 text-white self-end ml-auto"
              }`}
            >
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown>
                  {msg.text}
                </ReactMarkdown>
              </div>

            </div>
          ))}

          {isTyping && (
            <div className="bg-white text-gray-500 px-3 py-2 rounded-lg text-sm shadow w-fit animate-pulse">
              Typing...
            </div>
          )}
        </div>


        <div className="p-3 border-t border-purple-300 bg-purple-100 flex items-center gap-2">
          <input
            type="text"
            className="flex-1 px-4 py-2 rounded-full text-sm border border-purple-300 focus:outline-none"
            placeholder="Finance It Up..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button
            onClick={handleSend}
            className="bg-purple-400 hover:bg-purple-600 text-white p-2 rounded-full"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </>
  );
}
