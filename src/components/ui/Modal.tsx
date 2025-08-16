"use client";

import React from "react";
import { Button } from "./Button";

export interface ModalProps {
    title: string;
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ title, open, onClose, children }) => {
    if (!open) return null;
    return (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4">
            <div className="w-full max-w-lg rounded-lg bg-background text-foreground shadow-xl">
                <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 p-4">
                    <h2 className="text-base font-semibold">{title}</h2>
                    <Button aria-label="Close dialog" variant="ghost" onClick={onClose}>
                        ✕
                    </Button>
                </div>
                <div className="p-4">{children}</div>
            </div>
        </div>
    );
};


