import { Skeleton, Alert, ProductCard } from '@shopify/shop-minis-react';
import type { Product as ShopifyProduct } from '@shopify/shop-minis-platform';

interface ImageGenerationStepProps {
  product: ShopifyProduct;
  generatedImageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

export function ImageGenerationStep({
  product,
  generatedImageUrl,
  isLoading,
  error
}: ImageGenerationStepProps) {
  console.log('[ImageGenerationStep] Component render', {
    productTitle: product.title,
    isLoading,
    hasGeneratedImage: !!generatedImageUrl,
    hasError: !!error,
  });

  // Show loading
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="w-full h-64 rounded-lg" />
          <p className="text-center text-sm text-gray-500">
            Analyzing your room and generating design...
          </p>
        </div>
      </div>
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
  );
}
