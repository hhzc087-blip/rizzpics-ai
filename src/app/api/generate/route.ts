import { NextRequest, NextResponse } from "next/server";
import Replicate from "replicate";
import axios from "axios";
import { supabase } from "@/lib/supabase";

// Initialize Replicate client
const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
});

const SIMULATION_PROMPTS: Record<string, string> = {
  beard: "full groomed masculine beard, thick facial hair, rugged look",
  jawline: "sharp defined jawline, hollow cheeks, chiseled chin, model facial structure, mewing results",
  eyes: "hunter eyes, piercing gaze, deep set eyes, positive canthal tilt, confident stare",
  skin: "flawless glass skin, clear complexion, glowing healthy skin, smooth texture, no acne"
};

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
    const { userImage, gender = "man", age = 28, promptOverride, simulation, orderId } = body;

    if (!userImage) {
      return NextResponse.json(
        { error: "User image is required" },
        { status: 400 }
      );
    }

    if (!orderId) {
      return NextResponse.json(
        { error: "Order ID is required" },
        { status: 401 }
      );
    }

    // ------------------------------------------------------------------
    // SECURITY STEP 1: Verify Order with Lemon Squeezy
    // ------------------------------------------------------------------
    try {
      const lsResponse = await axios.get(`https://api.lemonsqueezy.com/v1/orders/${orderId}`, {
        headers: {
          Authorization: `Bearer ${process.env.LEMONSQUEEZY_API_KEY}`,
          Accept: 'application/vnd.api+json',
          'Content-Type': 'application/vnd.api+json'
        }
      });

      const orderData = lsResponse.data;
      if (orderData.data.attributes.status !== 'paid') {
        return NextResponse.json(
          { error: "Order not paid" },
          { status: 401 }
        );
      }
    } catch (lsError) {
      console.error("Lemon Squeezy Verification Failed:", lsError);
      // For dev/testing without a real order ID, you might want to bypass this.
      // But for production, this should block.
      // return NextResponse.json({ error: "Invalid Order ID" }, { status: 401 });
      
      // NOTE: If the API key is missing or the order doesn't exist, this throws.
      // We return 401 to be safe.
      return NextResponse.json({ error: "Order verification failed" }, { status: 401 });
    }

    // ------------------------------------------------------------------
    // SECURITY STEP 2: Check & Deduct Credits with Supabase
    // ------------------------------------------------------------------
    
    // Check existing record
    let { data: orderRecord, error: fetchError } = await supabase
      .from('orders')
      .select('credits_remaining')
      .eq('order_id', orderId)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 is "Row not found"
      console.error("Supabase Fetch Error:", fetchError);
      return NextResponse.json({ error: "Database error" }, { status: 500 });
    }

    if (!orderRecord) {
      // Scenario A: First time use. Create record.
      // We start with 39 because we are about to use 1 right now.
      const { error: insertError } = await supabase
        .from('orders')
        .insert([{ order_id: orderId, credits_remaining: 39 }]);

      if (insertError) {
        console.error("Supabase Insert Error:", insertError);
        return NextResponse.json({ error: "Failed to initialize credits" }, { status: 500 });
      }
    } else {
      // Scenario B: Returning user.
      if (orderRecord.credits_remaining <= 0) {
        return NextResponse.json(
          { error: "You have used all your photo generations." }, 
          { status: 403 }
        );
      }

      // Deduct credit
      const { error: updateError } = await supabase
        .from('orders')
        .update({ credits_remaining: orderRecord.credits_remaining - 1 })
        .eq('order_id', orderId);

      if (updateError) {
        console.error("Supabase Update Error:", updateError);
        return NextResponse.json({ error: "Failed to update credits" }, { status: 500 });
      }
    }

    // ------------------------------------------------------------------
    // STEP 3: Generate Image (Replicate)
    // ------------------------------------------------------------------

    // 3. Construct Prompt
    // Default "Suit & Bar" prompt as requested
    let basePrompt = `A realistic photo of a ${age} year old ${gender} wearing a tailored navy suit, holding a whiskey glass, sitting in a dimly lit high-end bar, soft cinematic lighting, 8k, photorealistic, texture of skin`;
    
    // Add simulation prompt if selected
    if (simulation && SIMULATION_PROMPTS[simulation]) {
      basePrompt += `, ${SIMULATION_PROMPTS[simulation]}`;
    }

    const finalPrompt = promptOverride ? 
      (simulation && SIMULATION_PROMPTS[simulation] ? `${promptOverride}, ${SIMULATION_PROMPTS[simulation]}` : promptOverride) 
      : basePrompt;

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
