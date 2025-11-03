import { ProductData } from "../types";

// Hardcoded product data for each style
// Replace these with actual Shopify product GIDs and image URLs
export const productData: ProductData = {
  modern: {
    products: [
      {
        name: "Modern Waterfall Console Table",
        image_url:
          "https://artisanborn.com/cdn/shop/files/ModernWaterfallConsoleTable-CascadeSeries-1.jpg?v=1711981057",
        gid: "gid://shopify/Product/7594305126648",
      },
    ],
  },
  traditional: {
    products: [
      {
        name: "Classic Table Lamp",
        image_url:
          "https://via.placeholder.com/400x400/8B7355/FFFFFF?text=Classic+Table+Lamp",
        gid: "gid://shopify/Product/2234567890",
      },
      {
        name: "Wooden Side Table",
        image_url:
          "https://via.placeholder.com/400x400/A0826D/FFFFFF?text=Wooden+Side+Table",
        gid: "gid://shopify/Product/2234567891",
      },
      {
        name: "Ornate Mirror",
        image_url:
          "https://via.placeholder.com/400x400/C9A87C/FFFFFF?text=Ornate+Mirror",
        gid: "gid://shopify/Product/2234567892",
      },
      {
        name: "Persian Rug",
        image_url:
          "https://via.placeholder.com/400x400/8B4513/FFFFFF?text=Persian+Rug",
        gid: "gid://shopify/Product/2234567893",
      },
    ],
  },
  scandinavian: {
    products: [
      {
        name: "Minimalist Candle Holder",
        image_url:
          "https://via.placeholder.com/400x400/654321/FFFFFF?text=Minimalist+Candle+Holder",
        gid: "gid://shopify/Product/3234567890",
      },
      {
        name: "Light Wood Chair",
        image_url:
          "https://via.placeholder.com/400x400/8B4726/FFFFFF?text=Light+Wood+Chair",
        gid: "gid://shopify/Product/3234567891",
      },
      {
        name: "Neutral Area Rug",
        image_url:
          "https://via.placeholder.com/400x400/A0522D/FFFFFF?text=Neutral+Area+Rug",
        gid: "gid://shopify/Product/3234567892",
      },
      {
        name: "Ceramic Decorative Tray",
        image_url:
          "https://via.placeholder.com/400x400/708090/FFFFFF?text=Ceramic+Decorative+Tray",
        gid: "gid://shopify/Product/3234567893",
      },
    ],
  },
};

// Style metadata for display
export const styleMetadata = {
  modern: {
    name: "Modern",
    description: "Clean lines, minimalist design, and contemporary aesthetics",
  },
  traditional: {
    name: "Traditional",
    description: "Classic elegance with rich colors and ornate details",
  },
  scandinavian: {
    name: "Scandinavian",
    description: "Light, airy spaces with natural materials and functional design",
  },
};
