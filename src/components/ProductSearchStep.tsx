import { useEffect } from 'react';
import { Skeleton, Alert, useProductSearch } from '@shopify/shop-minis-react';
import type { Product as ShopifyProduct } from '@shopify/shop-minis-platform';
import { StyleType } from '../types';

interface ProductSearchStepProps {
  style: StyleType;
  onProductFound: (product: ShopifyProduct) => void;
}

export function ProductSearchStep({ style, onProductFound }: ProductSearchStepProps) {
  console.log('[ProductSearchStep] Component render', { style });

  // Hook always called - no conditional logic before it
  const { products, loading, error } = useProductSearch({
    query: style,
    filters: {
      category: ['gid://shopify/TaxonomyCategory/hg-3'], // home decor
      available: true,
    },
    first: 1,
  });

  console.log('[ProductSearchStep] Search state:', {
    loading,
    hasError: !!error,
    productCount: products?.length || 0,
  });

  // Handle search completion
  useEffect(() => {
    if (products?.[0]) {
      console.log('[ProductSearchStep] Product found:', products[0].title);
      onProductFound(products[0]);
    }
  }, [products, onProductFound]);

  // Show loading
  if (loading) {
    return (
      <div className="space-y-2">
        <Skeleton className="w-full h-64 rounded-lg" />
        <p className="text-center text-sm text-gray-500">
          Searching for {style} style products...
        </p>
      </div>
    );
  }

  // Show errors
  if (error) {
    return (
      <Alert variant="destructive">
        Failed to search products: {error.message}
      </Alert>
    );
  }

  // Show no products found
  if (!products?.length) {
    return (
      <Alert variant="default">
        No products found for {style} style in home decor. Please try a different style.
      </Alert>
    );
  }

  // Product found, waiting for parent to transition to next step
  return (
    <div className="space-y-2">
      <Skeleton className="w-full h-64 rounded-lg" />
      <p className="text-center text-sm text-gray-500">
        Product found! Preparing to generate design...
      </p>
    </div>
  );
}
