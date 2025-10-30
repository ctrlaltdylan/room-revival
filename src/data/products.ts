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
  colonial: {
    products: [
      {
        name: "Colonial Candle Holder",
        image_url:
          "https://via.placeholder.com/400x400/654321/FFFFFF?text=Colonial+Candle+Holder",
        gid: "gid://shopify/Product/3234567890",
      },
      {
        name: "Windsor Chair",
        image_url:
          "https://via.placeholder.com/400x400/8B4726/FFFFFF?text=Windsor+Chair",
        gid: "gid://shopify/Product/3234567891",
      },
      {
        name: "Braided Area Rug",
        image_url:
          "https://via.placeholder.com/400x400/A0522D/FFFFFF?text=Braided+Area+Rug",
        gid: "gid://shopify/Product/3234567892",
      },
      {
        name: "Pewter Decorative Tray",
        image_url:
          "https://via.placeholder.com/400x400/708090/FFFFFF?text=Pewter+Decorative+Tray",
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
  colonial: {
    name: "Colonial",
    description: "Rustic charm with historical American style elements",
  },
};
