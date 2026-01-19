# API Setup Guide

This project uses two APIs for food analysis:

## 1. Google Gemini Vision API (Image Recognition)

**Purpose:** Identifies food items from uploaded images using AI vision

**Setup:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Get API Key" or "Create API Key"
4. Copy your API key
5. Add to `.env.local` file:
   ```
   GOOGLE_GEMINI_API_KEY=your_api_key_here
   ```

**Features:**
- Free tier: 60 requests per minute
- Accurate food recognition from images
- Works with various image formats (JPG, PNG, WEBP)
- No image size restrictions

## 2. USDA FoodData Central API (Nutritional Data)

**Purpose:** Retrieves detailed nutritional information for identified foods

**Setup:**
1. Visit [USDA API Signup](https://fdc.nal.usda.gov/api-key-signup.html)
2. Fill out the form with your email
3. Check your email for the API key
4. Add to `.env.local` file:
   ```
   NEXT_PUBLIC_USDA_API_KEY=your_api_key_here
   ```

**Features:**
- Free tier: 3,600 requests per hour
- Comprehensive nutritional database
- Foundation Foods and SR Legacy data
- Detailed macros and micronutrients

## Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Copy from .env.example
cp .env.example .env.local
```

Then add your API keys to `.env.local`

## Alternative APIs (Optional)

If you prefer different APIs, you can modify `/app/api/food-image/route.ts`:

### OpenAI GPT-4 Vision
- More accurate but paid
- API: https://platform.openai.com/

### Clarifai Food Recognition
- Specialized food model
- API: https://www.clarifai.com/

### Roboflow
- Custom food detection models
- API: https://roboflow.com/
