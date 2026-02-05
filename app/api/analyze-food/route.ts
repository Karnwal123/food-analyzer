import { NextRequest, NextResponse } from 'next/server'

// Helper function to get nutrient value from USDA response
function getNutrientValue(nutrients: any[], nutrientId: number): string {
  const nutrient = nutrients.find((n: any) => n.nutrientId === nutrientId)
  if (!nutrient) return 'N/A'
  
  const value = nutrient.value || 0
  const unit = nutrient.unitName || ''
  
  return `${value.toFixed(1)}${unit}`
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const image = formData.get('image') as File | null
    const foodName = formData.get('foodName') as string | null

    if (!image && !foodName) {
      return NextResponse.json(
        { error: 'Please provide either an image or food name' },
        { status: 400 }
      )
    }

    const usdaApiKey = process.env.NEXT_PUBLIC_USDA_API_KEY
    
    if (!usdaApiKey) {
      throw new Error('USDA API key not configured')
    }

    // If image is provided, extract food name from filename
    // In a production app, you'd use an image recognition API here
    let searchQuery = foodName || ''
    if (image && !foodName) {
      // Extract food name from image filename
      searchQuery = image.name
        .replace(/\.[^/.]+$/, '') // Remove extension
        .replace(/[_-]/g, ' ') // Replace underscores/hyphens with spaces
    }

    // Search for food in USDA database
    const searchUrl = `https://api.nal.usda.gov/fdc/v1/foods/search?query=${searchQuery}&pageSize=1&api_key=${usdaApiKey}`
    
    const searchResponse = await fetch(searchUrl)
    
    if (!searchResponse.ok) {
      throw new Error(`USDA API error: ${searchResponse.status}`)
    }

    const searchData = await searchResponse.json()
    
    if (!searchData.foods || searchData.foods.length === 0) {
      return NextResponse.json(
        { error: `No nutritional data found for "${searchQuery}"` },
        { status: 404 }
      )
    }

    const food = searchData.foods[0]
    const nutrients = food.foodNutrients || []

    // USDA Nutrient IDs
    // 1003: Protein, 1004: Total lipid (fat), 1005: Carbohydrate
    // 1008: Energy (Calories), 1079: Fiber, 1089: Iron
    // 1087: Calcium, 1162: Vitamin C

    // Return the nutrition data formatted for the frontend
    return NextResponse.json({
      name: food.description || searchQuery,
      protein: getNutrientValue(nutrients, 1003),
      calories: getNutrientValue(nutrients, 1008).replace('kcal', ''),
      carbs: getNutrientValue(nutrients, 1005),
      fat: getNutrientValue(nutrients, 1004),
      fiber: getNutrientValue(nutrients, 1079),
      iron: getNutrientValue(nutrients, 1089),
      calcium: getNutrientValue(nutrients, 1087),
      vitamin_c: getNutrientValue(nutrients, 1162),
    })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { 
        error: 'Failed to analyze food',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
