"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "@/lib/types";

interface ChatWindowProps {
  guestId: string;
  guestName: string;
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
}

export default function ChatWindow({ guestId, guestName, messages, onSendMessage }: ChatWindowProps) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    onSendMessage(input.trim());
    setInput("");
  };

  return (
    <div className="flex flex-col h-[600px] max-w-lg mx-auto rounded-2xl overflow-hidden shadow-xl border border-gray-200">
      {/* Header */}
      <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#25d366] flex items-center justify-center text-lg font-bold">
          🏨
        </div>
        <div>
          <div className="font-semibold text-sm">Country Inn Concierge</div>
          <div className="text-xs text-green-200">Chat with {guestName}</div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#ece5dd]">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === "guest" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-3 py-2 text-sm shadow ${
                msg.sender === "guest"
                  ? "bg-[#dcf8c6] text-gray-900"
                  : msg.sender === "bot"
                  ? "bg-white text-gray-900"
                  : "bg-blue-100 text-gray-900"
              }`}
            >
              {msg.sender !== "guest" && (
                <div className="text-xs font-semibold mb-1 text-[#075e54]">
                  {msg.sender === "bot" ? "🤖 Concierge Bot" : "👨‍💼 Reception"}
                </div>
              )}
              <div className="whitespace-pre-wrap">{msg.message}</div>
              <div className="text-[10px] text-gray-500 text-right mt-1">
                {new Date(msg.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-[#f0f0f0] p-3 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
          className="flex-1 rounded-full px-4 py-2 text-sm border border-gray-300 focus:outline-none focus:border-[#075e54]"
        />
        <button
          onClick={handleSend}
          className="bg-[#075e54] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#064e46] transition cursor-pointer"
        >
          ▶
        </button>
      </div>
    </div>
  );
}
