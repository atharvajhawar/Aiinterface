"use client";

import React from "react";
import { ChatMessage } from "@/lib/types";
import { ChatBubble } from "./ui/ChatBubble";
import { Button } from "./ui/Button";
import { downloadAsJson, copyToClipboard } from "@/lib/utils";

export const ChatArea: React.FC<{ messages: ChatMessage[]; onClear: () => void }> = ({ messages, onClear }) => {
    const transcript = messages
        .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
        .join("\n\n");
    return (
        <div className="flex h-full flex-col gap-3">
            <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">{messages.length} messages</div>
                <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => copyToClipboard(transcript)} disabled={messages.length === 0}>
                        Copy
                    </Button>
                    <Button variant="secondary" onClick={() => downloadAsJson("chat.json", messages)} disabled={messages.length === 0}>
                        Download JSON
                    </Button>
                    <Button variant="ghost" onClick={onClear} disabled={messages.length === 0}>
                        Clear
                    </Button>
                </div>
            </div>
            <div className="flex-1 space-y-2 overflow-auto rounded-md border border-black/10 p-3 dark:border-white/10">
                {messages.length === 0 ? (
                    <div className="text-sm text-gray-500">No messages yet. Start by sending a prompt.</div>
                ) : (
                    messages.map((m) => <ChatBubble key={m.id} message={m} />)
                )}
            </div>
        </div>
    );
};


