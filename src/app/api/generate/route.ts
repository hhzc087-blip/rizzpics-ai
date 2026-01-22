import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";

// Initialize Replicate client
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

export async function POST(req: NextRequest) {
  try {
    // 1. Validate Environment Variables
    if (!process.env.REPLICATE_API_TOKEN) {
      return NextResponse.json(
        { error: "REPLICATE_API_TOKEN is not set" },
        { status: 500 }
      );
    }

    // 2. Parse Request Body
    const body = await req.json();
    const { userImage, gender = "man", age = 28, promptOverride } = body;

    if (!userImage) {
      return NextResponse.json(
        { error: "User image is required" },
        { status: 400 }
      );
    }

    // 3. Construct Prompt
    // Default "Suit & Bar" prompt as requested
    const basePrompt = `A realistic photo of a ${age} year old ${gender} wearing a tailored navy suit, holding a whiskey glass, sitting in a dimly lit high-end bar, soft cinematic lighting, 8k, photorealistic, texture of skin`;
    const finalPrompt = promptOverride || basePrompt;

    // 4. Call Replicate API (Flux.1 Dev)
    // We use image-to-image to preserve some identity/structure from the original selfie
    // Note: Flux.1 Dev supports 'image' input for img2img. 
    // Strength 0.7-0.8 allows significant change while keeping some structure, 
    // but for "Identity Consistency" ideally we'd use a LoRA or Adapter.
    // For this MVP, we rely on img2img with a carefully balanced prompt_strength.
    
    console.log("Starting generation with prompt:", finalPrompt);

    const output = await replicate.run(
      "black-forest-labs/flux-1-dev",
      {
        input: {
          prompt: finalPrompt,
          image: userImage, // Expecting a data URI or URL
          go_fast: true,
          guidance: 3.5,
          megapixels: "1",
          num_outputs: 1,
          aspect_ratio: "3:4", // Portrait for dating apps
          output_format: "jpg",
          output_quality: 90,
          prompt_strength: 0.6, // 0.6 means 60% prompt, 40% original image structure. Adjust as needed.
          num_inference_steps: 28
        }
      }
    );

    console.log("Generation complete:", output);

    // 5. Return Result
    // Output is typically an array of URLs or streams. Flux usually returns an array of 1 URL.
    return NextResponse.json({ 
      success: true, 
      imageUrl: output 
    });

  } catch (error: any) {
    console.error("Error generating image:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate image" },
      { status: 500 }
    );
  }
}
