import { createOpenAI } from '@ai-sdk/openai';
import { generateText, experimental_generateImage as generateImage } from 'ai';
import { Product } from '../types';

// Configure OpenAI provider
let openaiProvider: ReturnType<typeof createOpenAI> | null = null;
let apiKey: string = '';

export function configureOpenAI(key: string) {
  console.log('[openai.ts] Configuring OpenAI client with API key');
  console.log('[openai.ts] API Key length:', key.length);
  console.log('[openai.ts] API Key prefix:', key.substring(0, 20) + '...');

  // Store API key for provider configuration
  apiKey = key;

  // Create OpenAI provider with API key
  openaiProvider = createOpenAI({
    apiKey: key,
  });

  console.log('[openai.ts] OpenAI client configured successfully');
}

/**
 * Generate a room redesign using OpenAI's GPT-4o with vision
 * @param roomImageUrl - URL or base64 data URL of the room photo
 * @param style - The style to apply (modern, traditional, scandinavian)
 * @param products - Products to include in the design
 * @returns Generated text description (GPT-4o doesn't generate images directly)
 */
export async function generateRoomDesignWithOpenAI(
  roomImageUrl: string,
  style: string,
  products: Product[]
): Promise<string> {
  const callId = Math.random().toString(36).substring(7);
  console.log(`[openai.ts generateRoomDesignWithOpenAI ${callId}] Function called`, {
    style,
    productCount: products.length,
    products: products.map(p => p.name),
    roomImageUrlLength: roomImageUrl.length,
    timestamp: new Date().toISOString(),
  });

  try {
    // Build array of product image URLs
    const productImageUrls = products.map((p) => p.image_url);

    console.log(`[openai.ts generateRoomDesignWithOpenAI ${callId}] Image URLs:`, {
      totalImages: 1 + productImageUrls.length,
      roomImage: 'provided',
      productImages: productImageUrls.length,
    });

    // Build prompt with style and product names
    const productNames = products.map((p) => p.name).join(', ');
    const systemPrompt = `You are an expert interior designer. Analyze the provided room image and product images, then provide detailed instructions for how to redesign the room in ${style} style while integrating these products: ${productNames}.`;

    console.log(`[openai.ts generateRoomDesignWithOpenAI ${callId}] Generated prompt:`, systemPrompt);

    // Prepare content with images
    const content: any[] = [
      {
        type: 'text',
        text: `Analyze this room and describe how to redesign it in ${style} style, integrating these products: ${productNames}. Be specific about placement, colors, and how the products complement the style.`,
      },
      {
        type: 'image',
        image: roomImageUrl,
      },
    ];

    // Add product images
    productImageUrls.forEach((url) => {
      content.push({
        type: 'image',
        image: url,
      });
    });

    // Check if OpenAI provider is configured
    if (!openaiProvider) {
      throw new Error('OpenAI provider not configured. Please set VITE_OPENAI_API_KEY in your environment.');
    }

    // Call OpenAI GPT-4o with vision
    console.log(`[openai.ts generateRoomDesignWithOpenAI ${callId}] Calling OpenAI API (gpt-4o)...`);
    const result = await generateText({
      model: openaiProvider('gpt-4o'),
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content,
        },
      ],
    });

    console.log(`[openai.ts generateRoomDesignWithOpenAI ${callId}] API response received`, {
      hasText: !!result.text,
      textLength: result.text?.length || 0,
    });

    if (result.text) {
      console.log(`[openai.ts generateRoomDesignWithOpenAI ${callId}] Success! Response:`, result.text.substring(0, 200));
      return result.text;
    }

    console.error(`[openai.ts generateRoomDesignWithOpenAI ${callId}] No text in response`);
    throw new Error('No response generated');
  } catch (error) {
    console.error(`[openai.ts generateRoomDesignWithOpenAI ${callId}] Error:`, error);
    throw new Error(
      `Failed to generate room design with OpenAI: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Generate a room redesign image using GPT-4o analysis + DALL-E 3 generation
 * @param roomImageUrl - URL or base64 data URL of the room photo
 * @param style - The style to apply (modern, traditional, scandinavian)
 * @param products - Products to include in the design
 * @returns Object with both the analysis text and generated image URL
 */
export async function generateRoomDesignWithImage(
  roomImageUrl: string,
  style: string,
  products: Product[]
): Promise<{ analysis: string; imageUrl: string }> {
  const callId = Math.random().toString(36).substring(7);
  console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Function called`);

  try {
    // Check if API key is configured
    if (!apiKey) {
      throw new Error('OpenAI API key not configured. Please set VITE_OPENAI_API_KEY in your environment.');
    }

    // Step 1: Get GPT-4o analysis
    console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Step 1: Getting GPT-4o analysis...`);
    const analysis = await generateRoomDesignWithOpenAI(roomImageUrl, style, products);
    console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Analysis received (${analysis.length} chars)`);

    // Step 2: Generate DALL-E 3 prompt from analysis
    const productNames = products.map((p) => p.name).join(', ');
    const dallePrompt = `Take this exact room and maintain its EXACT layout, walls, flooring, windows, and architectural features. Do not redesign or recreate the room. Instead, photorealistically place and integrate these specific products into the existing space: ${productNames}. Keep the same room perspective, lighting conditions, and spatial dimensions. The products should look naturally placed in the room as if they were professionally staged there. Apply ${style} style through the product placement and minor styling touches only. ${analysis.substring(0, 300)}. Photorealistic, natural lighting, professional interior photography, ultra-realistic product placement.`;

    console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Step 2: Generating image with DALL-E 3...`);
    console.log(`[openai.ts generateRoomDesignWithImage ${callId}] DALL-E prompt:`, dallePrompt.substring(0, 200) + '...');

    // Step 3: Create a configured OpenAI provider for this request
    const provider = createOpenAI({
      apiKey: apiKey,
    });

    // Step 4: Call DALL-E 3 using AI SDK
    const imageResult = await generateImage({
      model: provider.image('dall-e-3'),
      prompt: dallePrompt,
      size: '1792x1024', // Landscape format
      providerOptions: {
        openai: {
          quality: 'standard',
          style: 'natural',
          response_format: 'url', // Request URL instead of base64
        },
      },
    });

    console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Image result received`);

    // AI SDK wraps the response with 'images' instead of 'data'
    const firstImage = imageResult.images?.[0] as any;

    if (!firstImage) {
      console.error(`[openai.ts generateRoomDesignWithImage ${callId}] No images in response:`, imageResult);
      throw new Error('No images in DALL-E response');
    }

    // Extract image URL or base64 from response
    // AI SDK uses 'url' or 'base64Data' (not 'b64_json')
    const urlFromResponse = firstImage.url as string | undefined;
    const base64Data = firstImage.base64Data as string | undefined;

    console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Extracted values:`, {
      hasUrl: !!urlFromResponse,
      hasBase64: !!base64Data,
      base64Length: base64Data?.length || 0,
    });

    let imageUrl: string;

    if (urlFromResponse) {
      // URL format
      imageUrl = urlFromResponse;
      console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Image generated successfully (URL format):`, imageUrl);
    } else if (base64Data) {
      // Base64 format - convert to data URL
      imageUrl = `data:image/png;base64,${base64Data}`;
      console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Image generated successfully (base64 length: ${base64Data.length})`);
    } else {
      console.error(`[openai.ts generateRoomDesignWithImage ${callId}] No image data in first image:`, firstImage);
      throw new Error('No image data (URL or base64) in DALL-E response');
    }

    // Log the revised prompt if available (AI SDK stores it in the image object)
    const revisedPrompt = firstImage.revisedPrompt as string | undefined;
    if (revisedPrompt) {
      console.log(`[openai.ts generateRoomDesignWithImage ${callId}] Revised prompt:`, revisedPrompt);
    }

    return {
      analysis,
      imageUrl,
    };
  } catch (error) {
    console.error(`[openai.ts generateRoomDesignWithImage ${callId}] Error:`, error);
    throw new Error(
      `Failed to generate room design with image: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}
