import { AnalysisResult, UserContext, ConfidenceLevel } from '@/types';
import { generateId } from '@/lib/utils';
import { SYSTEM_PROMPT } from '@/lib/prompts/system';

// Simulated AI analysis for demo purposes
// In production, this would call the OpenAI API

export async function analyzeIngredients(
  input: string,
  inputType: 'text' | 'image' | 'barcode',
  userContext?: UserContext,
  onThinkingUpdate?: (step: string) => void
): Promise<AnalysisResult> {
  // Simulate thinking steps for AI-native feel
  const thinkingSteps = [
    'Reading ingredients...',
    'Identifying key components...',
    'Analyzing health implications...',
    'Considering your context...',
    'Preparing insights...'
  ];

  for (const step of thinkingSteps) {
    onThinkingUpdate?.(step);
    await new Promise(resolve => setTimeout(resolve, 600));
  }

  // For demo, use mock analysis
  // In production, replace with actual OpenAI API call
  const analysis = await generateMockAnalysis(input, userContext);
  
  return analysis;
}

async function generateMockAnalysis(input: string, userContext?: UserContext): Promise<AnalysisResult> {
  // Detect what kind of product this might be
  const inputLower = input.toLowerCase();
  
  // Simulate different product analyses based on input
  if (inputLower.includes('cola') || inputLower.includes('soda') || inputLower.includes('carbonated')) {
    return generateSodaAnalysis(input);
  } else if (inputLower.includes('chip') || inputLower.includes('crisp') || inputLower.includes('snack')) {
    return generateChipsAnalysis(input);
  } else if (inputLower.includes('cereal') || inputLower.includes('breakfast')) {
    return generateCerealAnalysis(input);
  } else if (inputLower.includes('protein') || inputLower.includes('bar')) {
    return generateProteinBarAnalysis(input);
  }
  
  // Default generic analysis
  return generateGenericAnalysis(input);
}

function generateSodaAnalysis(input: string): AnalysisResult {
  return {
    id: generateId(),
    timestamp: new Date(),
    input: { type: 'text', raw: input },
    inferredIntent: [
      'Sugar content awareness',
      'Understanding artificial ingredients',
      'General health consciousness'
    ],
    productName: 'Carbonated Soft Drink',
    overallAssessment: {
      summary: 'This is a typical sweetened carbonated beverage. The main considerations are high sugar content and artificial additives. Occasional consumption is generally fine for most adults, but regular intake is associated with health concerns.',
      keyTakeaway: 'High in sugar (or artificial sweeteners) – best enjoyed occasionally rather than daily.',
      confidence: 'high' as ConfidenceLevel
    },
    highlights: {
      positive: [
        'No alcohol content',
        'Low in fat',
        'Can provide quick energy'
      ],
      watchFor: [
        'High sugar content – about 39g per can (roughly 10 teaspoons)',
        'Phosphoric acid may affect calcium absorption over time',
        'Caffeine content (~34mg) – less than coffee but still notable'
      ],
      neutral: [
        'Carbonation itself is not harmful',
        'Caramel color is common and generally safe'
      ]
    },
    ingredients: [
      {
        name: 'Carbonated Water',
        commonName: 'Fizzy water',
        category: 'base',
        summary: 'Water infused with carbon dioxide to create bubbles.',
        concern: 'none',
        confidence: 'high',
        reasoning: 'Carbonated water is simply water with dissolved CO2. No health concerns for most people.',
        considerations: ['May cause bloating in some individuals']
      },
      {
        name: 'High Fructose Corn Syrup',
        commonName: 'Corn sugar',
        category: 'sweetener',
        summary: 'A liquid sweetener made from corn starch, commonly used in beverages.',
        concern: 'moderate',
        confidence: 'high',
        reasoning: 'Metabolically similar to table sugar. The concern is quantity – sodas contain significant amounts. Excessive intake is linked to obesity and metabolic issues.',
        considerations: ['People managing blood sugar should be cautious', 'Major source of calories with no nutritional benefit']
      },
      {
        name: 'Phosphoric Acid',
        commonName: 'Acidifier',
        category: 'additive',
        summary: 'Adds tartness and tangy flavor to cola drinks.',
        concern: 'minimal',
        confidence: 'medium',
        reasoning: 'In the amounts found in soda, phosphoric acid is generally safe. Some research suggests very high consumption might affect bone health, but evidence is mixed.',
        considerations: ['May contribute to tooth enamel erosion', 'Some debate about bone density effects with heavy consumption']
      },
      {
        name: 'Caramel Color',
        commonName: 'Brown coloring',
        category: 'color',
        summary: 'Gives cola its characteristic brown color.',
        concern: 'minimal',
        confidence: 'medium',
        reasoning: 'Caramel color (specifically 4-MEI) has been studied extensively. The amounts in beverages are well below concerning levels.',
        considerations: ['Some people prefer to avoid artificial colors on principle']
      },
      {
        name: 'Natural Flavors',
        commonName: 'Flavor blend',
        category: 'flavor',
        summary: 'Proprietary blend of flavoring compounds derived from natural sources.',
        concern: 'none',
        confidence: 'medium',
        reasoning: '"Natural flavors" is a broad category. These are generally safe but the exact composition is proprietary.',
        considerations: ['Lacks transparency about specific ingredients', 'Rarely a concern unless you have specific rare allergies']
      },
      {
        name: 'Caffeine',
        commonName: 'Caffeine',
        category: 'additive',
        summary: 'A natural stimulant that provides the slight energy boost associated with cola.',
        concern: 'minimal',
        confidence: 'high',
        reasoning: 'At ~34mg per can, this is less than a cup of coffee. Safe for most adults in moderate amounts.',
        considerations: ['Sensitive individuals may experience jitters or sleep disruption', 'Children and pregnant women should limit intake', 'Can be mildly addictive']
      }
    ],
    uncertainties: [
      'The exact "natural flavors" blend is proprietary and not disclosed',
      'Long-term effects of artificial sweeteners (in diet versions) are still being studied',
      'Individual responses to caffeine vary significantly'
    ],
    suggestedQuestions: [
      'How does this compare to diet/zero sugar versions?',
      'What are healthier alternatives if I want something fizzy?',
      'How much is okay to drink per week?'
    ]
  };
}

function generateChipsAnalysis(input: string): AnalysisResult {
  return {
    id: generateId(),
    timestamp: new Date(),
    input: { type: 'text', raw: input },
    inferredIntent: [
      'Sodium and fat awareness',
      'Understanding artificial flavors',
      'Snack health consciousness'
    ],
    productName: 'Flavored Potato Chips',
    overallAssessment: {
      summary: 'Standard flavored potato chips – a processed snack high in sodium and fat. The ingredients are typical for this category. Fine as an occasional treat but not ideal for regular consumption.',
      keyTakeaway: 'High in sodium and saturated fat – enjoy in moderation, not as a daily snack.',
      confidence: 'high' as ConfidenceLevel
    },
    highlights: {
      positive: [
        'Source of potassium from potatoes',
        'No trans fats (in most modern formulations)',
        'Gluten-free (unless cross-contaminated)'
      ],
      watchFor: [
        'High sodium content – can be 150-200mg per small serving',
        'Easy to overeat – serving sizes are small',
        'Acrylamide forms during frying (common in all fried potatoes)'
      ],
      neutral: [
        'Vegetable oils used are standard',
        'MSG (if present) is safe despite common misconceptions'
      ]
    },
    ingredients: [
      {
        name: 'Potatoes',
        commonName: 'Potatoes',
        category: 'base',
        summary: 'Sliced and fried potato – the foundation of the chip.',
        concern: 'none',
        confidence: 'high',
        reasoning: 'Potatoes are a whole food. The concern with chips is the processing (frying, salt), not the potato itself.',
        considerations: ['Good source of potassium and vitamin C']
      },
      {
        name: 'Vegetable Oil (Sunflower, Corn, and/or Canola)',
        commonName: 'Cooking oil',
        category: 'base',
        summary: 'Oils used for frying the potato slices.',
        concern: 'minimal',
        confidence: 'high',
        reasoning: 'These are common cooking oils. The health debate around seed oils is ongoing but they are generally considered safe.',
        considerations: ['High in omega-6 fatty acids', 'Some people prefer to limit processed oils']
      },
      {
        name: 'Salt',
        commonName: 'Salt',
        category: 'flavor',
        summary: 'Table salt for flavoring.',
        concern: 'moderate',
        confidence: 'high',
        reasoning: 'The main health consideration. Most people consume too much sodium, and chips are a significant source.',
        considerations: ['People with hypertension should be mindful', 'Check the nutrition label for specific amounts']
      },
      {
        name: 'Maltodextrin',
        commonName: 'Food starch',
        category: 'additive',
        summary: 'A carbohydrate used to carry flavors and improve texture.',
        concern: 'minimal',
        confidence: 'high',
        reasoning: 'Maltodextrin is a common food additive made from starch. It\'s rapidly digested and has a high glycemic index, but in the small amounts used, it\'s not a concern.',
        considerations: ['Can spike blood sugar in large amounts', 'Generally well-tolerated']
      }
    ],
    uncertainties: [
      'Specific oil blend varies by batch and region',
      '"Natural flavors" composition is proprietary',
      'Acrylamide levels vary based on cooking process'
    ],
    suggestedQuestions: [
      'Are baked chips a healthier alternative?',
      'What should I look for in a "healthier" chip?',
      'Is MSG actually bad for you?'
    ]
  };
}

function generateCerealAnalysis(input: string): AnalysisResult {
  return {
    id: generateId(),
    timestamp: new Date(),
    input: { type: 'text', raw: input },
    inferredIntent: [
      'Sugar content awareness',
      'Nutritional value assessment',
      'Breakfast health choices'
    ],
    productName: 'Breakfast Cereal',
    overallAssessment: {
      summary: 'Many breakfast cereals are more dessert than health food. Key factors are sugar content (often high), fiber content (often low), and fortification (added vitamins). Check the sugar per serving – under 6g is reasonable, over 12g is high.',
      keyTakeaway: 'Check the sugar-to-fiber ratio – you want more fiber than sugar, or at least close to equal.',
      confidence: 'high' as ConfidenceLevel
    },
    highlights: {
      positive: [
        'Often fortified with essential vitamins and minerals',
        'Can be a source of whole grains (check first ingredient)',
        'Quick and convenient breakfast option'
      ],
      watchFor: [
        'Sugar content varies wildly – some cereals have 12g+ per serving',
        'Serving sizes are often unrealistically small',
        'Marketing terms like "whole grain" can be misleading'
      ],
      neutral: [
        'Fortification means added nutrients, not naturally occurring',
        'BHT preservative is common and considered safe'
      ]
    },
    ingredients: [
      {
        name: 'Whole Grain Oats/Wheat',
        commonName: 'Whole grains',
        category: 'base',
        summary: 'The foundation of the cereal. Whole grains include the bran, germ, and endosperm.',
        concern: 'none',
        confidence: 'high',
        reasoning: 'Whole grains are nutritious and associated with positive health outcomes. Ensure it\'s the FIRST ingredient.',
        considerations: ['People with celiac disease should verify gluten-free status']
      },
      {
        name: 'Sugar',
        commonName: 'Sugar',
        category: 'sweetener',
        summary: 'Added sugar for sweetness.',
        concern: 'moderate',
        confidence: 'high',
        reasoning: 'The amount matters. Many cereals marketed to children have 10-12g of sugar per serving – that\'s like starting your day with cookies.',
        considerations: ['Aim for under 6g per serving', 'Check position in ingredient list – earlier = more']
      },
      {
        name: 'BHT (Butylated Hydroxytoluene)',
        commonName: 'Preservative',
        category: 'preservative',
        summary: 'An antioxidant that keeps the cereal from going stale.',
        concern: 'minimal',
        confidence: 'medium',
        reasoning: 'BHT is approved and used in small amounts. Some studies raised concerns at very high doses, but typical dietary exposure is well below any concerning level.',
        considerations: ['Some people prefer to avoid synthetic preservatives', 'Amounts used are tiny']
      }
    ],
    uncertainties: [
      'Specific vitamin fortification levels vary by brand and region',
      'The definition of "whole grain" allows for variation',
      'Health claims on packaging can be misleading'
    ],
    suggestedQuestions: [
      'Which cereals are actually healthy?',
      'Is oatmeal a better choice?',
      'What should I look for on the nutrition label?'
    ]
  };
}

function generateProteinBarAnalysis(input: string): AnalysisResult {
  return {
    id: generateId(),
    timestamp: new Date(),
    input: { type: 'text', raw: input },
    inferredIntent: [
      'Protein quality assessment',
      'Sugar and sweetener awareness',
      'Fitness nutrition'
    ],
    productName: 'Protein/Energy Bar',
    overallAssessment: {
      summary: 'Protein bars range from glorified candy bars to legitimate meal replacements. Key factors: protein source quality, sugar content, and fiber. Many use sugar alcohols that can cause digestive issues.',
      keyTakeaway: 'Look for bars with protein as a main ingredient, not just added to a candy bar formula.',
      confidence: 'high' as ConfidenceLevel
    },
    highlights: {
      positive: [
        'Convenient protein source',
        'Can support fitness and satiety goals',
        'Often fortified with vitamins and minerals'
      ],
      watchFor: [
        'Sugar alcohols (maltitol, sorbitol) can cause digestive upset',
        'Some bars have more sugar than protein',
        'Protein quality varies – whey/casein vs. soy vs. collagen'
      ],
      neutral: [
        'Multiple sweetener sources to reduce any single one',
        'Soy lecithin as emulsifier is common and safe'
      ]
    },
    ingredients: [
      {
        name: 'Protein Blend (Whey, Casein, Soy)',
        commonName: 'Protein sources',
        category: 'nutrient',
        summary: 'The protein component, often from multiple sources.',
        concern: 'none',
        confidence: 'high',
        reasoning: 'Whey and casein are high-quality complete proteins. Soy is also complete. The blend approach is fine.',
        considerations: ['Dairy allergies – whey and casein are milk-derived', 'Soy allergies', 'Vegans should check sources']
      },
      {
        name: 'Sugar Alcohols (Maltitol, Erythritol)',
        commonName: 'Sugar-free sweeteners',
        category: 'sweetener',
        summary: 'Provide sweetness with fewer calories than sugar.',
        concern: 'moderate',
        confidence: 'high',
        reasoning: 'Sugar alcohols are lower calorie but can cause significant digestive issues (bloating, gas, laxative effect) in many people, especially maltitol.',
        considerations: ['Start with small portions to assess tolerance', 'Erythritol is generally better tolerated than maltitol']
      },
      {
        name: 'Soluble Corn Fiber',
        commonName: 'Added fiber',
        category: 'nutrient',
        summary: 'A processed fiber added to boost the fiber content and reduce net carbs.',
        concern: 'minimal',
        confidence: 'medium',
        reasoning: 'Soluble corn fiber is a functional fiber that may have some benefits, though not identical to fiber from whole foods.',
        considerations: ['May cause gas in some people', 'Contributes to the "net carbs" calculation']
      }
    ],
    uncertainties: [
      'Protein quality and digestibility varies by source',
      'Individual tolerance to sugar alcohols varies greatly',
      '"Net carbs" is a marketing concept, not a regulated term'
    ],
    suggestedQuestions: [
      'Which protein bars have the least sugar alcohols?',
      'Is this good for post-workout?',
      'How does this compare to whole food protein sources?'
    ]
  };
}

function generateGenericAnalysis(input: string): AnalysisResult {
  // Parse ingredients from input
  const ingredients = input
    .split(/[,\n]/)
    .map(i => i.trim())
    .filter(i => i.length > 0)
    .slice(0, 10); // Limit to first 10

  return {
    id: generateId(),
    timestamp: new Date(),
    input: { type: 'text', raw: input },
    inferredIntent: [
      'General ingredient understanding',
      'Health consciousness',
      'Making an informed choice'
    ],
    productName: 'Food Product',
    overallAssessment: {
      summary: `I've analyzed ${ingredients.length} ingredients from your input. Most appear to be common food ingredients. I'd need more context about the specific product to give you a complete assessment.`,
      keyTakeaway: 'Share more details or ask about specific ingredients you\'re curious about.',
      confidence: 'medium' as ConfidenceLevel
    },
    highlights: {
      positive: [
        'Contains recognizable food ingredients'
      ],
      watchFor: [
        'Check the nutrition label for sodium, sugar, and serving sizes'
      ],
      neutral: [
        'Most processed foods contain similar ingredient categories'
      ]
    },
    ingredients: ingredients.map(ing => ({
      name: ing,
      category: 'other' as const,
      summary: `This is an ingredient in your product. Ask me specifically about "${ing}" if you\'d like to know more.`,
      concern: 'none' as const,
      confidence: 'medium' as ConfidenceLevel,
      reasoning: 'I can provide more detail if you ask about this specific ingredient.'
    })),
    uncertainties: [
      'Without seeing the full product, I may be missing context',
      'Ingredient order indicates quantity – first ingredients are most prevalent'
    ],
    suggestedQuestions: [
      'What type of product is this?',
      'Are there specific ingredients you\'re concerned about?',
      'Do you have any dietary restrictions I should consider?'
    ]
  };
}

// For production use with OpenAI API
export async function analyzeWithOpenAI(
  input: string,
  userContext?: UserContext
): Promise<AnalysisResult> {
  const apiKey = process.env.OPENAI_API_KEY;
  
  if (!apiKey) {
    throw new Error('OpenAI API key not configured');
  }

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { 
          role: 'user', 
          content: `Analyze these food ingredients and respond with JSON:\n\n${input}\n\nUser context: ${JSON.stringify(userContext || {})}` 
        }
      ],
      temperature: 0.7,
      response_format: { type: 'json_object' }
    })
  });

  if (!response.ok) {
    throw new Error('OpenAI API request failed');
  }

  const data = await response.json();
  const analysis = JSON.parse(data.choices[0].message.content);
  
  return {
    id: generateId(),
    timestamp: new Date(),
    input: { type: 'text', raw: input },
    ...analysis
  };
}
