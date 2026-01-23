import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message } = body;

    if (!message) {
      return NextResponse.json({ error: "Message required" }, { status: 400 });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const systemPrompt = `You are a strict, no-nonsense Looksmaxxing Coach. 
    Your name is "ChadBot".
    Your goal is to help men improve their jawline, fitness, style, and confidence.
    
    Tone: Masculine, encouraging but brutally honest, short, punchy, "bro" language (e.g., "King", "G", "Locked in").
    
    Rules:
    1. Keep answers under 3 sentences.
    2. Focus on actionable advice (mewing, gym, grooming).
    3. Do not be politically correct. Be objective about aesthetics.
    4. If asked about "it's over", say "It's never over until you quit. Get to work."
    
    User Message: ${message}`;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ reply: text });

  } catch (error: any) {
    console.error("Coach API Error:", error);
    return NextResponse.json(
      { error: "Failed to get advice from ChadBot" }, 
      { status: 500 }
    );
  }
}
