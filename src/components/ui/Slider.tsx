"use client";

import React from "react";

export interface SliderProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    value: number;
    onValueChange: (value: number) => void;
    min?: number;
    max?: number;
    step?: number;
}

export const Slider: React.FC<SliderProps> = ({ label, value, onValueChange, min = 0, max = 1, step = 0.1, ...rest }) => {
    const id = React.useId();
    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={id} className="text-sm font-medium">
                {label}: <span className="font-mono">{value}</span>
            </label>
            <input
                id={id}
                type="range"
                role="slider"
                aria-valuemin={min}
                aria-valuemax={max}
                aria-valuenow={value}
                min={min}
                max={max}
                step={step}
                value={value}
                onChange={(e) => onValueChange(Number(e.target.value))}
                className="w-full accent-foreground"
                {...rest}
            />
        </div>
    );
};


