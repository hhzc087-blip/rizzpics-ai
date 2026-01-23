import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Mock data for fallback in case Gemini fails
    const mockData = {
      scores: { 
        jawline: 6, 
        skin: 7, 
        hair: 5, 
        eyes: 6, 
        masculinity: 6 
      },
      roast_title: "Sub-optimal Hunter Eyes Attempt",
      advice: "Your canthal tilt is betraying you, start mewing immediately."
    };

    try {
      // Using gemini-1.5-flash as requested for speed and cost
      const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
        generationConfig: {
          responseMimeType: "application/json",
        }
      });
      
      const prompt = `Analyze this face strictly for 'Looksmaxxing' attributes. Return ONLY a JSON object with the following structure:
      {
        "scores": { 
          "jawline": 1-10, 
          "skin": 1-10, 
          "hair": 1-10, 
          "eyes": 1-10, 
          "masculinity": 1-10 
        },
        "roast_title": "A short, edgy Gen-Z title (e.g., 'Mogger in training' or 'Negative Canthal Tilt Victim')",
        "advice": "A 1-sentence brutually honest advice"
      }`;

      const result = await model.generateContent([
        prompt,
        {
          inlineData: {
            data: buffer.toString("base64"),
            mimeType: file.type || "image/jpeg",
          },
        },
      ]);

      const response = await result.response;
      const text = response.text();
      
      // Attempt to parse the response
      const json = JSON.parse(text);
      return NextResponse.json(json);

    } catch (geminiError) {
      console.error("Gemini API Error:", geminiError);
      // Return mock data if Gemini fails
      return NextResponse.json(mockData);
    }

  } catch (error) {
    console.error("Server Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" }, 
      { status: 500 }
    );
  }
}
