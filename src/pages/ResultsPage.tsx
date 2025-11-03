import type { Product as ShopifyProduct } from '@shopify/shop-minis-platform';
import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Button } from '@shopify/shop-minis-react';
import { StyleType } from '../types';
import { ProductSearchStep } from '../components/ProductSearchStep';
import { ImageGenerationStep } from '../components/ImageGenerationStep';
import { fileToDataUrl, generateRoomDesign } from '../services/fal';

interface LocationState {
  photoFile: File;
  photoUrl: string;
  selectedStyle: StyleType;
}

export function ResultsPage() {
  console.log('[ResultsPage] Component render');

  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as LocationState;

  const [foundProduct, setFoundProduct] = useState<ShopifyProduct | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Track if we've started generation for this product
  const hasStartedGenerationRef = useRef(false);

  console.log('[ResultsPage] State:', {
    hasPhotoFile: !!state?.photoFile,
    selectedStyle: state?.selectedStyle,
    hasFoundProduct: !!foundProduct,
    isGenerating,
    hasGeneratedImage: !!generatedImageUrl,
  });

  // Redirect to intro if missing data
  useEffect(() => {
    if (!state?.photoFile || !state?.selectedStyle) {
      console.log('[ResultsPage] Missing state data, redirecting to home');
      navigate('/');
    }
  }, [state?.photoFile, state?.selectedStyle, navigate]);

  // Generate image when product is found
  useEffect(() => {
    if (!foundProduct || hasStartedGenerationRef.current) {
      return;
    }

    hasStartedGenerationRef.current = true;
    const effectId = Math.random().toString(36).substring(7);
    console.log(`[ResultsPage useEffect ${effectId}] Product found, starting generation`);

    const generate = async () => {
      try {
        setIsGenerating(true);
        setGenerationError(null);

        // Convert file to data URL
        console.log(`[ResultsPage useEffect ${effectId}] Converting file to data URL`);
        const dataUrl = await fileToDataUrl(state.photoFile);

        // Extract fal.ai product data
        const falProduct = {
          name: foundProduct.title,
          image_url: foundProduct.featuredImage?.url || '',
        };
        console.log(`[ResultsPage useEffect ${effectId}] Product:`, falProduct.name);

        // Generate with fal.ai
        console.log(`[ResultsPage useEffect ${effectId}] Calling fal.ai API...`);
        const imageUrl = await generateRoomDesign(dataUrl, state.selectedStyle, [falProduct]);

        console.log(`[ResultsPage useEffect ${effectId}] Generation complete`);
        setGeneratedImageUrl(imageUrl);
      } catch (err) {
        console.error(`[ResultsPage useEffect ${effectId}] Failed to generate:`, err);
        setGenerationError(
          err instanceof Error ? err.message : 'Failed to generate room design. Please try again.'
        );
      } finally {
        setIsGenerating(false);
      }
    };

    generate();
  }, [foundProduct, state?.photoFile, state?.selectedStyle]);

  // Early return if missing data (after all hooks)
  if (!state?.photoFile || !state?.selectedStyle) {
    return null;
  }

  const handleReimagineAnother = () => {
    console.log('[ResultsPage] Reimagine another room - navigating to home');
    navigate('/');
  };

  return (
    <div className="min-h-screen flex flex-col p-6">
      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        <div className="mb-8">
          {!foundProduct ? (
            // Step 1: Search for products
            <>
              <h1 className="text-3xl font-bold text-center mb-2">
                your room reimagined
              </h1>
              <p className="text-lg text-center text-gray-600 mb-8">
                AI-powered design analysis and product recommendations
              </p>
              <ProductSearchStep
                style={state.selectedStyle}
                onProductFound={setFoundProduct}
              />
            </>
          ) : (
            // Step 2: Display generation result
            <ImageGenerationStep
              product={foundProduct}
              style={state.selectedStyle}
              generatedImageUrl={generatedImageUrl}
              isLoading={isGenerating}
              error={generationError}
            />
          )}
        </div>

        {/* Show "Reimagine another room" button after generation is complete */}
        {!isGenerating && generatedImageUrl && (
          <div className="mt-8">
            <Button onClick={handleReimagineAnother} className="w-full h-12">
              Reimagine another room
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
