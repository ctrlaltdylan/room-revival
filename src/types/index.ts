export type StyleType = 'modern' | 'traditional' | 'scandinavian';

export interface Product {
  name: string;
  image_url: string;
  gid: string;
}

export interface FalProduct {
  name: string;
  image_url: string;
}

export interface StyleData {
  products: Product[];
}

export interface ProductData {
  modern: StyleData;
  traditional: StyleData;
  scandinavian: StyleData;
}

export interface GenerationResult {
  imageUrl: string;
  products: Product[];
}

export interface StyleCardData {
  id: StyleType;
  name: string;
  description: string;
}
