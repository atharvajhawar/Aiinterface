"use client";

import React from "react";
import { ChatMessage } from "@/lib/types";

export const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.role === "user";
    return (
        <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
            <div
                className={`max-w-[70%] rounded-lg px-3 py-2 text-sm leading-6 ${
                    isUser ? "bg-foreground text-background" : "bg-black/[.05] dark:bg-white/[.06]"
                }`}
            >
                {message.content}
            </div>
        </div>
    );
};


