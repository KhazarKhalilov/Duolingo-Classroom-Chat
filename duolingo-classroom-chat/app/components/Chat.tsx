"use client";

import { useState } from "react";
import type { ChatMessage, Role } from "@/app/types/message";
import { sendMessage } from "@/app/api/chat";
import MessageItem from "@/app/components/MessageItem";
import MessageForm from "@/app/components/MessageForm";

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "seed-1",
      role: "teacher",
      text: "Welcome to classroom chat. Please keep it respectful 🙂",
      createdAt: Date.now() - 60_000,
    },
  ]);

  const [busy, setBusy] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  async function handleSend(values: { role: Role; text: string }) {
    setBusy(true);
    setApiError(null);

    const result = await sendMessage(values);

    if (!result.ok) {
      setApiError(`${result.error.code}: ${result.error.message}`);
      setBusy(false);
      return;
    }

    setMessages((prev) => [result.data, ...prev]);
    setBusy(false);
  }

  return (
    <div className="card">
      <header className="card__head">
        <h1 className="title">Duolingo Classroom Chat</h1>
        <p className="sub">
          Type-safe React + Zod validation + content moderation
        </p>
      </header>

      <MessageForm isBusy={busy} onSend={handleSend} />

      {apiError && <div className="apiError">{apiError}</div>}

      <div className="list">
        {messages.length === 0 ? (
          <div className="empty">No messages yet</div>
        ) : (
          messages.map((m) => (
            <MessageItem key={m.id} message={m} />
          ))
        )}
      </div>
    </div>
  );
}
