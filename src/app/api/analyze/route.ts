import { NextRequest, NextResponse } from 'next/server';
import { analyzeIngredients, analyzeWithOpenAI } from '@/lib/ai/analyze';
import { AnalyzeRequest } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();
    
    if (!body.input || body.input.trim().length === 0) {
      return NextResponse.json(
        { success: false, error: 'No input provided' },
        { status: 400 }
      );
    }

    // Use mock analysis for demo, or real OpenAI if API key is set
    const useRealAI = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here';
    
    let analysis;
    if (useRealAI) {
      analysis = await analyzeWithOpenAI(body.input, body.userContext);
    } else {
      // Use simulated analysis with thinking steps
      analysis = await analyzeIngredients(
        body.input,
        body.inputType || 'text',
        body.userContext
      );
    }

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to analyze ingredients' },
      { status: 500 }
    );
  }
}
