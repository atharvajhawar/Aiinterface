import { NextResponse } from "next/server";
import data from "@/data/templates.json";

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function GET(request: Request) {
    const url = new URL(request.url);
    const delayMs = Math.min(Math.max(Number(url.searchParams.get("delay") ?? 300), 0), 2000);
    const shouldError = url.searchParams.get("error") === "1";

    await delay(delayMs);

    if (shouldError) {
        return NextResponse.json({ message: "Failed to load templates" }, { status: 500 });
    }

    return NextResponse.json(data);
}


