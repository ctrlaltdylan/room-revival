# Room Revival - Shopify Mini

A mobile-only Shopify Mini that allows customers to upload photos of their rooms, select a design style, and generate AI-powered room redesigns with curated product recommendations.

## Features

- **Photo Upload**: Upload room photos from device gallery
- **Style Selection**: Choose from Modern, Traditional, or Colonial styles
- **AI-Powered Redesign**: Generate room redesigns using fal.ai's FLUX Pro model
- **Product Recommendations**: View and purchase curated products for each style
- **Mobile-Optimized**: Built exclusively for mobile devices in the Shop app

## Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API Keys

1. Copy the vars template:
   ```bash
   cp src/vars.example.ts src/vars.ts
   ```

2. Edit `src/vars.ts` and add your API keys:
   - **FAL_API_KEY**: Get from [fal.ai dashboard](https://fal.ai/dashboard)
   - **OPENAI_API_KEY**: Get from [OpenAI platform](https://platform.openai.com/api-keys) (optional, for testing)

   ```typescript
   export const FAL_API_KEY = 'your_fal_api_key_here';
   export const OPENAI_API_KEY = 'your_openai_api_key_here';
   ```

3. **Important**: `src/vars.ts` is gitignored and should never be committed to source control

### 3. Update Product Data

Edit `src/data/products.ts` to add real Shopify product data:

- Replace placeholder image URLs with actual product images
- Update product GIDs with actual Shopify product IDs
- Add more products as needed (3-5 recommended per style)

### 4. Update URLs in Manifest

Edit `src/manifest.json` and replace placeholder URLs:

- `privacy_policy_url`: Your privacy policy URL
- `terms_url`: Your terms of service URL

## Development

```bash
npx shop-minis dev
```

Press `i` for iOS Simulator, `a` for Android Emulator, or `q` for QR code.

## Project Structure

```
src/
├── pages/
│   ├── IntroPage.tsx          # Welcome screen with photo upload
│   ├── StyleSelectionPage.tsx # Style selection grid
│   └── ResultsPage.tsx        # Generated image + products
├── components/
│   ├── PhotoUpload.tsx        # File upload component
│   └── StyleCard.tsx          # Style selection card
├── services/
│   └── fal.ts                 # fal.ai integration
├── data/
│   └── products.ts            # Product data by style
├── types/
│   └── index.ts               # TypeScript interfaces
├── App.tsx                    # Main app with routing
├── main.tsx                   # Entry point
└── manifest.json              # Mini configuration
```

## User Flow

1. **Intro Screen**: User uploads a photo of their room
2. **Style Selection**: User selects a design style (Modern/Traditional/Colonial)
3. **Results**: AI generates a redesigned room image with curated products

## Configuration Notes

### API Integration

Room Revival supports **two AI services** that you can toggle between:

#### 1. fal.ai - GPT Image 1 Mini Edit (Default)

Located in `src/services/fal.ts`, uses the **GPT Image 1 Mini Edit** model for multi-image room editing:

- **Room photo** (uploaded by user) - Base image to edit
- **Product photos** (from product data) - Visual references for integration
- Multi-image support via `image_urls` array
- Advanced language understanding from GPT-5
- Cost: $0.02 per generated image
- **Output**: Generated room image

You can adjust:
- `num_images`: Number of outputs (default: 1, max: 4)
- `output_format`: jpeg, png, or webp (default: jpeg)

#### 2. OpenAI GPT-4o + DALL-E 3 (Active)

Located in `src/services/openai.ts`, uses a two-step OpenAI process:

**Step 1: GPT-4o Vision Analysis**
- Analyzes uploaded room photo and product images
- Understands room layout, lighting, and style
- Provides detailed design recommendations
- Multi-image understanding capabilities

**Step 2: DALL-E 3 Image Generation**
- Takes GPT-4o analysis as context
- Generates photorealistic room redesign image
- Integrates product information into the design
- High-quality output (1792x1024 landscape)

**Output**:
- Generated room redesign image (DALL-E 3)
- Detailed text analysis (GPT-4o)
- Product recommendations

Configuration:
- Set `VITE_OPENAI_API_KEY` in `.env.local`
- Supports project-specific API keys
- Uses AI SDK (`@ai-sdk/openai` and `ai` packages - Shopify Mini approved)
- Both text generation and image generation through AI SDK

### Product Data

Each style has 3-5 products in `src/data/products.ts`. Products should include:
- `name`: Display name
- `image_url`: Product image URL
- `gid`: Shopify product ID (format: `gid://shopify/Product/[id]`)

## Deployment

Before deploying:

1. Ensure all product GIDs and image URLs are valid
2. Update privacy policy and terms URLs in manifest
3. Test on both iOS and Android simulators
4. Verify bundle size is under 5MB

```bash
npx shop-minis submit
```

## Troubleshooting

### "Failed to generate room design"
- Check that your fal.ai API key is correctly set in `.env`
- Verify `trusted_domains` in manifest includes `api.fal.ai` and `cdn.fal.ai`
- Check console for detailed error messages

### Products not displaying
- Verify product GIDs are in the correct format
- Ensure product image URLs are accessible
- Check that products exist in your Shopify store

### Navigation issues
- Ensure you're testing on mobile simulators, not desktop browser
- Check that state is being passed correctly between routes

## License

Proprietary - Internal use only
