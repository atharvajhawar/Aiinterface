"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
}

const base =
    "inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
    primary: "bg-foreground text-background hover:bg-[#383838] dark:hover:bg-[#ccc]",
    secondary:
        "border border-black/10 dark:border-white/20 bg-transparent text-foreground hover:bg-black/[.05] dark:hover:bg-white/[.06]",
    ghost: "bg-transparent text-foreground hover:bg-black/[.05] dark:hover:bg-white/[.06]",
};

export const Button: React.FC<ButtonProps> = ({ variant = "primary", className = "", ...props }) => (
    <button className={`${base} ${variants[variant]} ${className}`} {...props} />
);


