import { NextRequest, NextResponse } from 'next/server';
import { SYSTEM_PROMPT, FOLLOW_UP_PROMPT } from '@/lib/prompts/system';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, previousAnalysis, userContext } = body;
    
    if (!question || !previousAnalysis) {
      return NextResponse.json(
        { success: false, error: 'Missing question or context' },
        { status: 400 }
      );
    }

    // Check if we have OpenAI API key
    const apiKey = process.env.OPENAI_API_KEY;
    const useRealAI = apiKey && apiKey !== 'your_openai_api_key_here';

    if (useRealAI) {
      // Use real OpenAI API
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4-turbo-preview',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT + '\n\n' + FOLLOW_UP_PROMPT },
            { 
              role: 'user', 
              content: `Previous analysis context:\n${JSON.stringify(previousAnalysis, null, 2)}\n\nUser context: ${JSON.stringify(userContext || {})}\n\nFollow-up question: ${question}` 
            }
          ],
          temperature: 0.7,
        })
      });

      if (!response.ok) {
        throw new Error('OpenAI API request failed');
      }

      const data = await response.json();
      
      return NextResponse.json({
        success: true,
        answer: data.choices[0].message.content
      });
    } else {
      // Generate mock follow-up response
      const mockResponse = generateMockFollowUp(question, previousAnalysis);
      
      return NextResponse.json({
        success: true,
        answer: mockResponse
      });
    }
  } catch (error) {
    console.error('Follow-up error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process follow-up question' },
      { status: 500 }
    );
  }
}

function generateMockFollowUp(question: string, previousAnalysis: any): string {
  const q = question.toLowerCase();
  
  if (q.includes('healthier') || q.includes('alternative') || q.includes('better')) {
    return `Great question! Based on your interest in ${previousAnalysis.productName || 'this product'}, here are some alternatives to consider:

**Lower-processed options:**
- Look for products with 5 or fewer ingredients
- Choose items where you recognize all the ingredients
- Check for "no added sugar" versions

**What to look for on labels:**
- Ingredients listed in descending order by weight
- Shorter ingredient lists often (but not always) indicate less processing
- Watch for multiple names for sugar (anything ending in -ose)

The "best" choice depends on your personal priorities - whether that's reducing sugar, avoiding certain additives, or other factors. Would you like me to explain more about any specific aspect?`;
  }
  
  if (q.includes('safe') || q.includes('dangerous') || q.includes('bad')) {
    return `I understand the concern! Here's my balanced take:

**Regarding safety:**
The ingredients in ${previousAnalysis.productName || 'this product'} are all approved for food use and considered safe at typical consumption levels. Regulatory agencies evaluate ingredients before approving them.

**Context matters:**
- Occasional consumption vs. daily consumption makes a difference
- Individual sensitivities vary
- Your overall diet pattern matters more than any single food

**My honest assessment:**
For most people, enjoying this occasionally is perfectly fine. The concerns arise more with heavy, regular consumption. If you have specific health conditions, that's where consulting a healthcare provider makes sense.

Is there a specific ingredient you'd like me to explain further?`;
  }
  
  if (q.includes('sugar') || q.includes('sweet')) {
    return `Let me break down the sweetener situation:

**In ${previousAnalysis.productName || 'this product'}:**
${previousAnalysis.ingredients?.some((i: any) => i.name.toLowerCase().includes('sugar') || i.name.toLowerCase().includes('syrup')) 
  ? 'This contains added sugars. Check the nutrition label for exact grams per serving.' 
  : 'This may use alternative sweeteners instead of traditional sugar.'}

**Understanding sweeteners:**
- Regular sugar: ~4 calories per gram, spikes blood sugar
- High fructose corn syrup: Metabolically similar to sugar
- Sugar alcohols (erythritol, etc.): Fewer calories, may cause digestive issues
- Artificial sweeteners (sucralose, etc.): Zero calories, debated long-term effects

**The bottom line:**
The dose makes the poison. Small amounts of any sweetener are generally fine for healthy adults. The concern is cumulative intake across your whole diet.

Would you like specific info about any sweetener type?`;
  }
  
  // Generic response
  return `That's a thoughtful question about ${previousAnalysis.productName || 'this product'}!

Based on my analysis, here are the key points to consider:

${previousAnalysis.overallAssessment?.keyTakeaway || 'This product has a typical ingredient profile for its category.'}

**What I'd consider:**
1. How often you consume this product
2. Your personal health goals and any sensitivities
3. How this fits into your overall diet

**Remember:**
- No single food is "good" or "bad" in isolation
- Context and frequency matter most
- Individual responses vary

Is there a specific aspect you'd like me to dig deeper into? I'm happy to explain any of the ingredients in more detail.`;
}
