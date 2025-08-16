"use client";

import React from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Button } from "./ui/Button";

export const ThemeToggle: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    return (
        <Button aria-label="Toggle theme" variant="secondary" onClick={toggleTheme}>
            {theme === "light" ? "🌞 Light" : "🌜 Dark"}
        </Button>
    );
};


