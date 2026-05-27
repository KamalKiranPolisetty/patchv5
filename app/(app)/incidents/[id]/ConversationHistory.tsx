interface ConvMessage {
  role: string;
  content: string;
  timestamp: string;
}

interface ConversationHistoryProps {
  messages: ConvMessage[];
}

export default function ConversationHistory({ messages }: ConversationHistoryProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 flex flex-col" data-testid="conversation-history">
      <h2 className="text-base font-semibold text-slate-800 px-5 py-4 border-b border-slate-100" data-testid="conversation-heading">
        Conversation
      </h2>
      <div className="flex flex-col gap-3 p-4 max-h-96 overflow-y-auto" data-testid="conversation-messages">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            data-testid={`conv-message-${msg.role}`}
          >
            <div
              className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm
                ${msg.role === "user"
                  ? "bg-blue-600 text-white rounded-br-none"
                  : "bg-slate-100 text-slate-800 border border-slate-200 rounded-bl-none"
                }`}
            >
              {msg.content}
              <p className={`text-xs mt-1 ${msg.role === "user" ? "text-blue-200" : "text-slate-400"}`}>
                {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
