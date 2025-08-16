"use client";

import React, { useEffect, useMemo, useState } from "react";
import { ModelSelector } from "@/components/ModelSelector";
import { PromptEditor } from "@/components/PromptEditor";
import { ParametersPanel } from "@/components/ParametersPanel";
import { ChatArea } from "@/components/ChatArea";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AppSessionState, ChatMessage, GenerationParameters, ModelSummary, PromptTemplate } from "@/lib/types";

export default function Home() {
  const [models, setModels] = useState<ModelSummary[]>([]);
  const [templates, setTemplates] = useState<PromptTemplate[]>([]);
  const [loadingModels, setLoadingModels] = useState<boolean>(true);
  const [loadingTemplates, setLoadingTemplates] = useState<boolean>(true);
  const [modelsError, setModelsError] = useState<string | null>(null);
  const [templatesError, setTemplatesError] = useState<string | null>(null);

  const [state, setState] = useState<AppSessionState>(() => ({
    selectedModelId: null,
    parameters: { temperature: 0.7, maxTokens: 512, topP: 1 },
    messages: [],
  }));

  useEffect(() => {
    async function fetchModels() {
      try {
        setLoadingModels(true);
        const res = await fetch("/api/models");
        if (!res.ok) throw new Error("Failed to fetch models");
        const data = await res.json();
        setModels(data.models ?? []);
      } catch (err) {
        setModelsError((err as Error).message);
      } finally {
        setLoadingModels(false);
      }
    }
    async function fetchTemplates() {
      try {
        setLoadingTemplates(true);
        const res = await fetch("/api/templates");
        if (!res.ok) throw new Error("Failed to fetch templates");
        const data = await res.json();
        setTemplates(data.templates ?? []);
      } catch (err) {
        setTemplatesError((err as Error).message);
      } finally {
        setLoadingTemplates(false);
      }
    }
    fetchModels();
    fetchTemplates();
  }, []);

  const selectedModel = useMemo(() => models.find((m) => m.id === state.selectedModelId) ?? null, [models, state.selectedModelId]);

  function handleSubmitPrompt(prompt: string) {
    const newUserMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: prompt,
      timestamp: Date.now(),
    };
    const newAssistantMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: `Pretend response for model ${selectedModel?.name ?? "(none)"}. Parameters: ${JSON.stringify(state.parameters)}`,
      timestamp: Date.now(),
    };
    setState((s) => ({ ...s, messages: [...s.messages, newUserMessage, newAssistantMessage] }));
  }

  function handleClearChat() {
    setState((s) => ({ ...s, messages: [] }));
  }

  function handleParamsChange(params: GenerationParameters) {
    setState((s) => ({ ...s, parameters: params }));
  }

  return (
    <div className="min-h-screen p-6 sm:p-10">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">AI Interface Prototype</h1>
          <p className="text-sm text-gray-500">Model selector, prompt editor, parameters, chat, theme</p>
        </div>
        <ThemeToggle />
      </div>

      <div className="grid gap-6 md:grid-cols-[320px_1fr]">
        <aside className="flex flex-col gap-4">
          <ModelSelector
            models={models}
            selectedId={state.selectedModelId}
            onChange={(id) => setState((s) => ({ ...s, selectedModelId: id }))}
            loading={loadingModels}
            error={modelsError}
          />
          <ParametersPanel value={state.parameters} onChange={handleParamsChange} />
        </aside>

        <main className="flex flex-col gap-4">
          <PromptEditor templates={templates} onSubmit={handleSubmitPrompt} />
          {loadingTemplates && <div className="text-sm text-gray-500">Loading templates…</div>}
          {templatesError && <div className="text-sm text-red-600">{templatesError}</div>}
          <ChatArea messages={state.messages} onClear={handleClearChat} />
        </main>
      </div>
    </div>
  );
}
