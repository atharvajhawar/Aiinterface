export interface ModelSummary {
    id: string;
    name: string;
    provider: string;
    contextWindow: number;
    description: string;
}

export interface PromptTemplate {
    id: string;
    name: string;
    description?: string;
    prompt: string;
}

export interface GenerationParameters {
    temperature: number; // 0.0 – 2.0
    maxTokens: number;   // model-dependent
    topP: number;        // 0.0 – 1.0
}

export type ChatRole = "system" | "user" | "assistant";

export interface ChatMessage {
    id: string;
    role: ChatRole;
    content: string;
    timestamp: number;
}

export interface AppSessionState {
    selectedModelId: string | null;
    parameters: GenerationParameters;
    messages: ChatMessage[];
}


