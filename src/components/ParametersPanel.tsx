"use client";

import React from "react";
import { GenerationParameters } from "@/lib/types";
import { Slider } from "./ui/Slider";

export interface ParametersPanelProps {
    value: GenerationParameters;
    onChange: (value: GenerationParameters) => void;
}

export const ParametersPanel: React.FC<ParametersPanelProps> = ({ value, onChange }) => {
    return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Slider label="Temperature" value={value.temperature} min={0} max={2} step={0.1} onValueChange={(temperature) => onChange({ ...value, temperature })} />
            <Slider label="Max tokens" value={value.maxTokens} min={64} max={4096} step={64} onValueChange={(maxTokens) => onChange({ ...value, maxTokens })} />
            <Slider label="Top P" value={value.topP} min={0} max={1} step={0.05} onValueChange={(topP) => onChange({ ...value, topP })} />
        </div>
    );
};


