import { Skeleton, Alert, ProductCard } from '@shopify/shop-minis-react';
import type { Product as ShopifyProduct } from '@shopify/shop-minis-platform';
import { useState, useEffect, useRef } from 'react';
import { StyleType } from '../types';

interface ImageGenerationStepProps {
  product: ShopifyProduct;
  style: StyleType;
  generatedImageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const LOADING_MESSAGES = [
  "Analyzing your room...",
  "Sprucing things up...",
  "Searching for products...",
  "Tidying a bit...",
  "Rearranging some things...",
  "Sweeping floors...",
  "Carefully adjusting lighting...",
  "Adding finishing touches..."
];

export function ImageGenerationStep({
  product,
  style,
  generatedImageUrl,
  isLoading,
  error
}: ImageGenerationStepProps) {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const intervalRef = useRef<number | null>(null);
  const progressIntervalRef = useRef<number | null>(null);
  const startTimeRef = useRef<number | null>(null);

  console.log('[ImageGenerationStep] Component render', {
    productTitle: product.title,
    isLoading,
    hasGeneratedImage: !!generatedImageUrl,
    hasError: !!error,
  });

  // Cycle through loading messages when loading
  useEffect(() => {
    if (!isLoading) {
      // Clear interval if not loading
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Set up interval to cycle messages every 3 seconds
    intervalRef.current = window.setInterval(() => {
      // Start fade out
      setIsTransitioning(true);

      // After 300ms (fade out complete), change message and fade in
      setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
        setIsTransitioning(false);
      }, 300);
    }, 3000);

    // Cleanup interval on unmount or when loading stops
    return () => {
      if (intervalRef.current !== null) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isLoading]);

  // Progress bar that fills over 60 seconds
  useEffect(() => {
    if (!isLoading) {
      // Reset progress and clear interval if not loading
      setLoadingProgress(0);
      if (progressIntervalRef.current !== null) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
      startTimeRef.current = null;
      return;
    }

    // Record start time
    startTimeRef.current = Date.now();
    setLoadingProgress(0);

    // Update progress every 100ms
    progressIntervalRef.current = window.setInterval(() => {
      if (startTimeRef.current === null) return;

      const elapsed = Date.now() - startTimeRef.current;
      const progress = Math.min((elapsed / 80000) * 100, 100); // 80000ms = 80 seconds
      setLoadingProgress(progress);

      // Stop at 100%
      if (progress >= 100 && progressIntervalRef.current !== null) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
    }, 100);

    // Cleanup interval on unmount or when loading stops
    return () => {
      if (progressIntervalRef.current !== null) {
        clearInterval(progressIntervalRef.current);
        progressIntervalRef.current = null;
      }
      startTimeRef.current = null;
    };
  }, [isLoading]);

  // Show loading
  if (isLoading) {
    return (
      <>
        <h1 className="text-3xl font-bold text-center mb-2">
          Reimagining your room
        </h1>
        <p className="text-lg text-center text-gray-600 mb-8">
          Finding the best products for your space. Generating your room could take some time.
        </p>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="relative">
              <Skeleton className="w-full h-64 rounded-lg" />

              {/* Progress bar at bottom of skeleton */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 rounded-b-lg overflow-hidden">
                <div
                  className="h-full bg-blue-500"
                  style={{
                    width: `${loadingProgress}%`,
                    transition: 'width 0.1s linear',
                    animation: 'pulse 2s ease-in-out infinite',
                  }}
                />
              </div>
            </div>

            <p
              className="text-center text-sm text-gray-500"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transition: 'opacity 0.3s ease-in-out'
              }}
            >
              {LOADING_MESSAGES[messageIndex]}
            </p>
          </div>
        </div>

        {/* Keyframe animation for pulse - needs to be in a style tag */}
        <style>{`
          @keyframes pulse {
            0%, 100% {
              opacity: 1;
            }
            50% {
              opacity: 0.7;
            }
          }
        `}</style>
      </>
    );
  }

  // Show error
  if (error) {
    return (
      <Alert variant="destructive" className="mb-4">
        <p>{error}</p>
      </Alert>
    );
  }

  // Show generated image and product
  return (
    <>
      <h1 className="text-3xl font-bold text-center mb-2">
        Your reimagined room
      </h1>
      <p className="text-lg text-center text-gray-600 mb-8">
        Like the look? Add it to your cart below
      </p>
      <div className="space-y-6">
        {/* Generated Image */}
        {generatedImageUrl && (
          <div>
            <img
              src={generatedImageUrl}
              alt="AI-generated room redesign"
              className="w-full rounded-lg shadow-lg"
            />
          </div>
        )}

        {/* Featured Product */}
        <div>
          <h2 className="text-2xl font-semibold mb-4">Featured Product</h2>
          <div className="grid grid-cols-2 gap-4">
            <ProductCard product={product} />
          </div>
        </div>
      </div>
    </>
  );
}
