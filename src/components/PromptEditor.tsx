"use client";

import React, { useMemo, useState } from "react";
import { PromptTemplate } from "@/lib/types";
import { Button } from "./ui/Button";

export interface PromptEditorProps {
    templates: PromptTemplate[];
    onSubmit: (prompt: string) => void;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({ templates, onSubmit }) => {
    const [value, setValue] = useState("");
    const [selectedTemplateId, setSelectedTemplateId] = useState<string>("");

    const selectedTemplate = useMemo(() => templates.find((t) => t.id === selectedTemplateId), [templates, selectedTemplateId]);

    function handleUseTemplate() {
        if (selectedTemplate) setValue(selectedTemplate.prompt);
    }

    return (
        <div className="flex flex-col gap-2">
            <div className="flex gap-2 items-center">
                <select
                    aria-label="Prompt template"
                    className="rounded-md border border-black/10 dark:border-white/10 bg-transparent p-2"
                    value={selectedTemplateId}
                    onChange={(e) => setSelectedTemplateId(e.target.value)}
                >
                    <option value="">Choose a template…</option>
                    {templates.map((t) => (
                        <option key={t.id} value={t.id} className="bg-background text-foreground">
                            {t.name}
                        </option>
                    ))}
                </select>
                <Button variant="secondary" onClick={handleUseTemplate} disabled={!selectedTemplateId}>
                    Use
                </Button>
            </div>
            <textarea
                className="min-h-[140px] rounded-md border border-black/10 dark:border-white/10 bg-transparent p-3"
                placeholder="Write your prompt here…"
                value={value}
                onChange={(e) => setValue(e.target.value)}
            />
            <div className="flex justify-end">
                <Button onClick={() => onSubmit(value)} disabled={!value.trim()}>
                    Send
                </Button>
            </div>
        </div>
    );
};


