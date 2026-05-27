"use client";
import { useEffect, useRef } from "react";

export interface Message {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: string;
}

interface ChatWindowProps {
  messages: Message[];
}

export default function ChatWindow({ messages }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      className="flex-1 overflow-y-auto flex flex-col gap-3 p-4 min-h-0"
      data-testid="chat-window"
    >
      {messages.length === 0 && (
        <div className="flex-1 flex items-center justify-center text-slate-400 text-sm" data-testid="chat-empty-state">
          Start by typing a message or select a category above.
        </div>
      )}
      {messages.map((msg, i) => (
        <div
          key={i}
          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          data-testid={`chat-message-${msg.role}`}
        >
          <div
            className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm
              ${msg.role === "user"
                ? "bg-blue-600 text-white rounded-br-none"
                : "bg-white text-slate-800 border border-slate-200 rounded-bl-none"
              }`}
          >
            {msg.content}
            {msg.timestamp && (
              <p className={`text-xs mt-1 ${msg.role === "user" ? "text-blue-200" : "text-slate-400"}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            )}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
}
