import { fal } from '@fal-ai/client';
import { FalProduct } from '../types';

// Configure fal.ai with API key
// In production, this should come from environment variables or secure storage
export function configureFal(apiKey: string) {
  console.log('[fal.ts] Configuring fal.ai client with API key');
  fal.config({
    credentials: apiKey,
  });
  console.log('[fal.ts] fal.ai client configured successfully');
}

interface FalImageResult {
  data: {
    images: Array<{
      url: string;
      width: number;
      height: number;
    }>;
  };
}

/**
 * Generate a room redesign using fal.ai's GPT Image 1 Mini Edit model
 * @param roomImageUrl - URL or base64 data URL of the room photo
 * @param style - The style to apply (modern, traditional, scandinavian)
 * @param products - Products to include in the design
 * @returns Generated image URL
 */
export async function generateRoomDesign(
  roomImageUrl: string,
  style: string,
  products: FalProduct[]
): Promise<string> {
  const callId = Math.random().toString(36).substring(7);
  console.log(`[fal.ts generateRoomDesign ${callId}] Function called`, {
    style,
    productCount: products.length,
    products: products.map(p => p.name),
    roomImageUrlLength: roomImageUrl.length,
    timestamp: new Date().toISOString(),
  });

  try {
    // Build array of all image URLs: room photo + product photos
    const productImageUrls = products.map((p) => p.image_url);
    const allImageUrls = [roomImageUrl, ...productImageUrls];

    console.log(`[fal.ts generateRoomDesign ${callId}] Image URLs:`, {
      totalImages: allImageUrls.length,
      roomImage: 'index 0',
      productImages: `indices 1-${productImageUrls.length}`,
      productImageUrls: productImageUrls,
    });

    // Build prompt with style and product names
    const productNames = products.map((p) => p.name).join(', ');
    const prompt = `Take this exact room and maintain its EXACT layout, walls, flooring, windows, and architectural features. Do not redesign or recreate the room. Instead, photorealistically place and integrate these specific products into the existing space: ${productNames}. Keep the same room perspective, lighting conditions, and spatial dimensions. The products should look naturally placed in the room as if they were professionally staged there. Apply ${style} style through the product placement and minor styling touches only. Photorealistic, natural lighting, professional interior photography, ultra-realistic product placement.`;

    console.log(`[fal.ts generateRoomDesign ${callId}] Generated prompt:`, prompt);

    // Call fal.ai GPT Image 1 Mini Edit model
    console.log(`[fal.ts generateRoomDesign ${callId}] Calling fal.subscribe API (GPT Image 1 Mini Edit)...`);
    const result = (await fal.subscribe('fal-ai/gpt-image-1-mini/edit', {
      input: {
        prompt: prompt,
        image_urls: allImageUrls,
        num_images: 1,
        output_format: 'jpeg',
      },
    })) as FalImageResult;

    console.log(`[fal.ts generateRoomDesign ${callId}] API response received`, {
      hasImages: !!result.data?.images,
      imageCount: result.data?.images?.length || 0,
    });

    // Return the generated image URL
    if (result.data?.images?.[0]?.url) {
      const generatedImageUrl = result.data.images[0].url;
      console.log(`[fal.ts generateRoomDesign ${callId}] Success! Image URL:`, generatedImageUrl);
      return generatedImageUrl;
    }

    console.error(`[fal.ts generateRoomDesign ${callId}] No image in response`);
    throw new Error('No image generated');
  } catch (error) {
    console.error(`[fal.ts generateRoomDesign ${callId}] Full error details:`, {
      error,
      errorMessage: error instanceof Error ? error.message : 'Unknown',
      errorStack: error instanceof Error ? error.stack : undefined,
      errorType: error instanceof Error ? error.constructor.name : typeof error,
      roomImageUrlLength: roomImageUrl?.length,
      productImageUrls: products?.map(p => p.image_url),
      style,
    });
    throw new Error(
      `Failed to generate room design: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Upload a File to fal.ai's storage service
 * This avoids base64 encoding and size limitations
 */
export async function uploadFileToFal(file: File): Promise<string> {
  console.log('[fal.ts uploadFileToFal] Uploading file:', {
    name: file.name,
    size: file.size,
    type: file.type,
  });

  try {
    // Use fal.ai's storage.upload API
    const url = await fal.storage.upload(file);
    console.log('[fal.ts uploadFileToFal] Upload successful:', url);
    return url;
  } catch (error) {
    console.error('[fal.ts uploadFileToFal] Upload failed:', error);
    throw new Error(`Failed to upload file to fal.ai: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

/**
 * Convert a File to a data URL for use with fal.ai
 * @deprecated Use uploadFileToFal() instead to avoid base64 size limitations
 */
export function fileToDataUrl(file: File): Promise<string> {
  console.log('[fal.ts fileToDataUrl] Converting file:', {
    name: file.name,
    size: file.size,
    type: file.type,
  });

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        console.log('[fal.ts fileToDataUrl] Conversion successful, data URL length:', reader.result.length);
        resolve(reader.result);
      } else {
        console.error('[fal.ts fileToDataUrl] Result is not a string');
        reject(new Error('Failed to convert file to data URL'));
      }
    };
    reader.onerror = () => {
      console.error('[fal.ts fileToDataUrl] FileReader error:', reader.error);
      reject(reader.error);
    };
    reader.readAsDataURL(file);
  });
}
