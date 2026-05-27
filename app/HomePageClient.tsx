"use client";
import { useState } from "react";
import CategoryTiles from "@/app/components/CategoryTiles";
import ChatWindow, { Message } from "@/app/components/ChatWindow";
import ChatInput from "@/app/components/ChatInput";
import FileUpload from "@/app/components/FileUpload";
import Link from "next/link";
import toast from "react-hot-toast";

export default function HomePageClient() {
  const [selectedTile, setSelectedTile] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [incidentId, setIncidentId] = useState<string | null>(null);
  const [incidentRef, setIncidentRef] = useState<string | null>(null);
  const [docIds, setDocIds] = useState<string[]>([]);
  const [sending, setSending] = useState(false);
  const [incidentStatus, setIncidentStatus] = useState<string>("Open");

  function handleUpload(docId: string) {
    setDocIds((prev) => [...prev, docId]);
  }

  async function handleSend(message: string) {
    if (sending) return;
    setSending(true);

    const userMsg: Message = { role: "user", content: message, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          incidentId,
          tile: selectedTile,
          documentIds: docIds,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Failed to send message");
        return;
      }

      if (!incidentId) {
        setIncidentId(data.incidentId);
        setIncidentRef(data.incidentRef);
      }
      setIncidentStatus(data.status);

      const aiMsg: Message = {
        role: "assistant",
        content: data.reply,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      toast.error("Failed to send message");
    } finally {
      setSending(false);
    }
  }

  const isResolved = incidentStatus === "Resolved";

  return (
    <div className="flex-1 flex flex-col max-w-3xl mx-auto w-full px-4 py-6 gap-4" data-testid="home-page">
      <CategoryTiles selected={selectedTile} onSelect={setSelectedTile} />

      {incidentRef && (
        <div className="text-xs text-slate-500 bg-white border border-slate-200 rounded-lg px-3 py-2" data-testid="incident-ref-banner">
          Incident: <strong>{incidentRef}</strong> — Status:{" "}
          <span className={incidentStatus === "Escalated" ? "text-red-600 font-semibold" : incidentStatus === "Resolved" ? "text-green-600 font-semibold" : "text-blue-600"}>
            {incidentStatus}
          </span>
          {" · "}
          <Link href={`/incidents/${incidentId}`} className="text-blue-600 hover:underline" data-testid="incident-detail-link">
            View details
          </Link>
        </div>
      )}

      <div className="flex-1 flex flex-col bg-white rounded-2xl border border-slate-200 shadow-sm min-h-[400px]">
        <ChatWindow messages={messages} />
        {isResolved ? (
          <div className="border-t border-slate-200 p-4 text-sm text-slate-500 text-center bg-slate-50 rounded-b-2xl" data-testid="resolved-chat-message">
            This incident is resolved.
          </div>
        ) : (
          <>
            <div className="px-3 pt-2 pb-0">
              <FileUpload tile={selectedTile} onUpload={handleUpload} />
            </div>
            <ChatInput onSend={handleSend} disabled={sending} />
          </>
        )}
      </div>
    </div>
  );
}
