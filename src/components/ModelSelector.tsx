"use client";

import React from "react";
import { ModelSummary } from "@/lib/types";

export interface ModelSelectorProps {
    models: ModelSummary[];
    selectedId: string | null;
    onChange: (id: string) => void;
    loading?: boolean;
    error?: string | null;
}

export const ModelSelector: React.FC<ModelSelectorProps> = ({ models, selectedId, onChange, loading, error }) => {
    if (loading) return <div className="text-sm text-gray-500">Loading models…</div>;
    if (error) return <div className="text-sm text-red-600">{error}</div>;
    return (
        <div className="flex flex-col gap-1">
            <label className="text-sm font-medium">Model</label>
            <select
                className="rounded-md border border-black/10 dark:border-white/10 bg-transparent p-2"
                value={selectedId ?? ""}
                onChange={(e) => onChange(e.target.value)}
            >
                <option value="" disabled>
                    Select a model…
                </option>
                {models.map((m) => (
                    <option key={m.id} value={m.id} className="bg-background text-foreground">
                        {m.name} • {m.provider}
                    </option>
                ))}
            </select>
        </div>
    );
};


