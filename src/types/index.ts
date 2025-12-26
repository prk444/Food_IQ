// Core types for FoodLens

export type ConfidenceLevel = 'high' | 'medium' | 'low' | 'uncertain';

export interface IngredientInsight {
  name: string;
  commonName?: string;
  category: 'additive' | 'preservative' | 'sweetener' | 'color' | 'flavor' | 'nutrient' | 'allergen' | 'base' | 'other';
  summary: string;
  concern: 'none' | 'minimal' | 'moderate' | 'notable' | 'significant';
  confidence: ConfidenceLevel;
  reasoning: string;
  considerations?: string[];
}

export interface AnalysisResult {
  id: string;
  timestamp: Date;
  input: {
    type: 'text' | 'image' | 'barcode';
    raw: string;
  };
  inferredIntent: string[];
  productName?: string;
  overallAssessment: {
    summary: string;
    keyTakeaway: string;
    confidence: ConfidenceLevel;
  };
  highlights: {
    positive: string[];
    watchFor: string[];
    neutral: string[];
  };
  ingredients: IngredientInsight[];
  uncertainties: string[];
  suggestedQuestions: string[];
}

export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  analysis?: AnalysisResult;
  isThinking?: boolean;
}

export interface UserContext {
  dietaryPreferences?: string[];
  allergies?: string[];
  healthGoals?: string[];
  avoidIngredients?: string[];
  previousQueries?: string[];
}

export interface ConversationState {
  messages: Message[];
  userContext: UserContext;
  isAnalyzing: boolean;
  currentThinkingStep?: string;
}

// API types
export interface AnalyzeRequest {
  input: string;
  inputType: 'text' | 'image' | 'barcode';
  userContext?: UserContext;
  followUpContext?: string;
}

export interface AnalyzeResponse {
  success: boolean;
  analysis?: AnalysisResult;
  error?: string;
  thinkingSteps?: string[];
}

// UI State types
export interface InputState {
  value: string;
  type: 'text' | 'image';
  imagePreview?: string;
  isProcessing: boolean;
}
