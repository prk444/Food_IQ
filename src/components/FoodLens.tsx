'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { 
  Sparkles, Leaf, Settings, History, Moon, Sun, 
  Zap, Shield, TrendingUp, ChevronDown, Menu, X,
  Scan, MessageSquare, BarChart3
} from 'lucide-react'
import { Message, AnalysisResult, ConversationState, UserContext } from '@/types'
import { generateId } from '@/lib/utils'
import InputArea from './InputArea'
import MessageBubble from './MessageBubble'
import AnalysisCard from './AnalysisCard'
import ThinkingIndicator from './ThinkingIndicator'
import SuggestedQuestions from './SuggestedQuestions'
import ExamplePrompts from './ExamplePrompts'
import UserPreferences from './UserPreferences'

// Helper function to personalize analysis based on user context
function personalizeAnalysis(analysis: AnalysisResult, userContext: UserContext): AnalysisResult {
  if (!userContext.allergies?.length && !userContext.dietaryPreferences?.length) {
    return analysis
  }

  const personalizedHighlights = { ...analysis.highlights }
  const personalizedWatchFor = [...analysis.highlights.watchFor]

  // Check for allergens
  if (userContext.allergies?.length) {
    analysis.ingredients.forEach(ingredient => {
      const name = ingredient.name.toLowerCase()
      
      if (userContext.allergies?.includes('dairy') && 
          (name.includes('milk') || name.includes('whey') || name.includes('casein') || name.includes('lactose'))) {
        personalizedWatchFor.unshift(`⚠️ Contains dairy (${ingredient.name}) - matches your allergy profile`)
      }
      
      if (userContext.allergies?.includes('gluten') && 
          (name.includes('wheat') || name.includes('barley') || name.includes('rye') || name.includes('gluten'))) {
        personalizedWatchFor.unshift(`⚠️ Contains gluten (${ingredient.name}) - matches your allergy profile`)
      }
      
      if (userContext.allergies?.includes('soy') && name.includes('soy')) {
        personalizedWatchFor.unshift(`⚠️ Contains soy (${ingredient.name}) - matches your allergy profile`)
      }
      
      if (userContext.allergies?.includes('nuts') && 
          (name.includes('almond') || name.includes('cashew') || name.includes('walnut') || name.includes('pecan'))) {
        personalizedWatchFor.unshift(`⚠️ Contains tree nuts (${ingredient.name}) - matches your allergy profile`)
      }
    })
  }

  // Check dietary preferences
  if (userContext.dietaryPreferences?.includes('vegan')) {
    analysis.ingredients.forEach(ingredient => {
      const name = ingredient.name.toLowerCase()
      if (name.includes('milk') || name.includes('whey') || name.includes('casein') || 
          name.includes('egg') || name.includes('honey') || name.includes('gelatin')) {
        personalizedWatchFor.unshift(`🌱 Contains non-vegan ingredient: ${ingredient.name}`)
      }
    })
  }

  if (userContext.dietaryPreferences?.includes('low-sugar')) {
    analysis.ingredients.forEach(ingredient => {
      const name = ingredient.name.toLowerCase()
      if (name.includes('sugar') || name.includes('syrup') || name.includes('dextrose') || 
          name.includes('fructose') || name.includes('sucrose')) {
        personalizedWatchFor.unshift(`🍬 Contains sugar/sweetener: ${ingredient.name}`)
      }
    })
  }

  personalizedHighlights.watchFor = personalizedWatchFor

  return {
    ...analysis,
    highlights: personalizedHighlights
  }
}

export default function FoodLens() {
  const [state, setState] = useState<ConversationState>({
    messages: [],
    userContext: {},
    isAnalyzing: false,
    currentThinkingStep: undefined
  })
  
  const [showPreferences, setShowPreferences] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const mainRef = useRef<HTMLDivElement>(null)
  const [showWelcome, setShowWelcome] = useState(true)
  const [analysisCount, setAnalysisCount] = useState(0)

  // Scroll-based animations
  const { scrollY } = useScroll()
  const headerOpacity = useTransform(scrollY, [0, 100], [1, 0.95])

  // Load preferences from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedPrefs = localStorage.getItem('foodlens-preferences')
      if (savedPrefs) {
        setState(prev => ({ ...prev, userContext: JSON.parse(savedPrefs) }))
      }
      // Check system dark mode preference
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setDarkMode(isDark)
    }
  }, [])

  // Apply dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [state.messages, scrollToBottom])

  const handleUpdatePreferences = (newPrefs: UserContext) => {
    setState(prev => ({ ...prev, userContext: newPrefs }))
    localStorage.setItem('foodlens-preferences', JSON.stringify(newPrefs))
  }

  const clearHistory = () => {
    setState(prev => ({ ...prev, messages: [] }))
    setShowWelcome(true)
  }

  const hasPreferences = (state.userContext.dietaryPreferences?.length || 0) > 0 ||
    (state.userContext.allergies?.length || 0) > 0 ||
    (state.userContext.healthGoals?.length || 0) > 0

  const handleAnalyze = useCallback(async (input: string) => {
    if (!input.trim() || state.isAnalyzing) return

    setShowWelcome(false)

    // Add user message
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: input,
      timestamp: new Date()
    }

    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isAnalyzing: true,
      currentThinkingStep: 'Starting analysis...'
    }))

    try {
      // Call the analysis API
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          input,
          inputType: 'text',
          userContext: state.userContext
        })
      })

      const data = await response.json()

      if (data.success && data.analysis) {
        // Personalize the analysis based on user preferences
        const personalizedAnalysis = personalizeAnalysis(data.analysis, state.userContext)
        
        const assistantMessage: Message = {
          id: generateId(),
          role: 'assistant',
          content: personalizedAnalysis.overallAssessment.summary,
          timestamp: new Date(),
          analysis: personalizedAnalysis
        }

        setState(prev => ({
          ...prev,
          messages: [...prev.messages, assistantMessage],
          isAnalyzing: false,
          currentThinkingStep: undefined
        }))
      } else {
        throw new Error(data.error || 'Analysis failed')
      }
    } catch (error) {
      console.error('Analysis error:', error)
      
      const errorMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: 'I had trouble analyzing that. Could you try again or rephrase your input?',
        timestamp: new Date()
      }

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, errorMessage],
        isAnalyzing: false,
        currentThinkingStep: undefined
      }))
    }
  }, [state.isAnalyzing, state.userContext])

  const handleFollowUp = useCallback((question: string) => {
    handleAnalyze(question)
  }, [handleAnalyze])

  const lastAnalysis = state.messages
    .filter(m => m.analysis)
    .pop()?.analysis

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-surface-50 via-surface-50 to-surface-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-900 relative overflow-x-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-400/10 dark:bg-primary-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-emerald-400/10 dark:bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-cyan-400/10 dark:bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <motion.header 
        style={{ opacity: headerOpacity }}
        className="sticky top-0 z-40 glass border-b border-surface-200/50 dark:border-zinc-800/50"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="relative">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-primary-400 via-primary-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-primary-500/25 dark:shadow-primary-500/15">
                  <Leaf className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Sparkles className="w-2.5 h-2.5 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-surface-900 via-surface-700 to-surface-800 dark:from-white dark:via-zinc-200 dark:to-zinc-300 bg-clip-text text-transparent">
                  FoodLens
                </h1>
                <p className="text-[10px] sm:text-xs text-surface-500 dark:text-zinc-500 font-medium tracking-wide">
                  AI-Powered Ingredient Analysis
                </p>
              </div>
            </motion.div>
            
            {/* Desktop Navigation */}
            <div className="hidden sm:flex items-center gap-1">
              {/* Stats Badge */}
              {analysisCount > 0 && (
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="mr-2 px-3 py-1.5 bg-primary-50 dark:bg-primary-900/20 rounded-full flex items-center gap-2"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-primary-600 dark:text-primary-400" />
                  <span className="text-xs font-semibold text-primary-700 dark:text-primary-300">
                    {analysisCount} analyzed
                  </span>
                </motion.div>
              )}

              {/* Dark mode toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDarkMode(!darkMode)}
                className="p-2.5 hover:bg-surface-100 dark:hover:bg-zinc-800 rounded-xl transition-all duration-200"
                title={darkMode ? 'Light mode' : 'Dark mode'}
              >
                <AnimatePresence mode="wait">
                  {darkMode ? (
                    <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                      <Sun className="w-5 h-5 text-amber-500" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                      <Moon className="w-5 h-5 text-indigo-500" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
              
              {/* Clear history */}
              <AnimatePresence>
                {state.messages.length > 0 && (
                  <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={clearHistory}
                    className="p-2.5 hover:bg-surface-100 dark:hover:bg-zinc-800 rounded-xl transition-all duration-200"
                    title="Clear history"
                  >
                    <History className="w-5 h-5 text-surface-500 dark:text-zinc-400" />
                  </motion.button>
                )}
              </AnimatePresence>
              
              {/* Preferences */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowPreferences(true)}
                className={`p-2.5 rounded-xl transition-all duration-200 relative ${
                  hasPreferences 
                    ? 'bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 text-primary-600 dark:text-primary-400' 
                    : 'hover:bg-surface-100 dark:hover:bg-zinc-800 text-surface-500 dark:text-zinc-400'
                }`}
                title="Preferences"
              >
                <Settings className="w-5 h-5" />
                {hasPreferences && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-br from-primary-500 to-emerald-500 rounded-full border-2 border-white dark:border-zinc-900" 
                  />
                )}
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="sm:hidden p-2 hover:bg-surface-100 dark:hover:bg-zinc-800 rounded-xl"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-surface-600 dark:text-zinc-400" />
              ) : (
                <Menu className="w-5 h-5 text-surface-600 dark:text-zinc-400" />
              )}
            </motion.button>
          </div>
          
          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="sm:hidden overflow-hidden"
              >
                <div className="pt-4 pb-2 flex items-center justify-center gap-2 border-t border-surface-200/50 dark:border-zinc-800/50 mt-3">
                  <button
                    onClick={() => { setDarkMode(!darkMode); setMobileMenuOpen(false); }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-100 dark:bg-zinc-800 text-sm"
                  >
                    {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    {darkMode ? 'Light' : 'Dark'}
                  </button>
                  <button
                    onClick={() => { setShowPreferences(true); setMobileMenuOpen(false); }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-100 dark:bg-zinc-800 text-sm"
                  >
                    <Settings className="w-4 h-4" />
                    Preferences
                  </button>
                  {state.messages.length > 0 && (
                    <button
                      onClick={() => { clearHistory(); setMobileMenuOpen(false); }}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-surface-100 dark:bg-zinc-800 text-sm"
                    >
                      <History className="w-4 h-4" />
                      Clear
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Preferences indicator */}
          <AnimatePresence>
            {hasPreferences && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="flex flex-wrap items-center gap-2 text-xs pt-3 border-t border-surface-200/30 dark:border-zinc-800/30 mt-3">
                  <span className="text-surface-500 dark:text-zinc-500 font-medium">Active filters:</span>
                  {state.userContext.dietaryPreferences?.map(pref => (
                    <motion.span 
                      key={pref} 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="px-2.5 py-1 bg-gradient-to-r from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 text-primary-700 dark:text-primary-300 rounded-full font-medium"
                    >
                      {pref}
                    </motion.span>
                  ))}
                  {state.userContext.allergies?.map(allergy => (
                    <motion.span 
                      key={allergy} 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="px-2.5 py-1 bg-gradient-to-r from-red-100 to-orange-100 dark:from-red-900/30 dark:to-orange-900/30 text-red-700 dark:text-red-300 rounded-full font-medium"
                    >
                      ⚠️ {allergy}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Main Content */}
      <main ref={mainRef} className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 relative z-10">
        <AnimatePresence mode="wait">
          {showWelcome && state.messages.length === 0 ? (
            <motion.div
              key="welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex flex-col items-center justify-center min-h-[65vh] text-center"
            >
              {/* Hero Logo */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                className="relative mb-8"
              >
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-primary-400 via-primary-500 to-emerald-600 flex items-center justify-center shadow-2xl shadow-primary-500/30 dark:shadow-primary-500/20">
                  <Leaf className="w-12 h-12 sm:w-14 sm:h-14 text-white" />
                </div>
                <motion.div 
                  className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Sparkles className="w-5 h-5 text-white" />
                </motion.div>
                {/* Animated rings */}
                <motion.div 
                  className="absolute inset-0 rounded-3xl border-2 border-primary-400/30"
                  animate={{ scale: [1, 1.2, 1.4], opacity: [0.5, 0.2, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              
              {/* Hero Text */}
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl sm:text-4xl lg:text-5xl font-bold text-surface-900 dark:text-white mb-4 leading-tight"
              >
                Understand what you're
                <span className="block bg-gradient-to-r from-primary-500 via-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                  really eating
                </span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-base sm:text-lg text-surface-600 dark:text-zinc-400 mb-4 max-w-lg leading-relaxed"
              >
                Paste ingredients, snap a photo, or describe any food product. 
                Our AI explains what matters in plain language.
              </motion.p>

              {/* Feature Pills */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-10"
              >
                {[
                  { icon: Zap, text: 'Instant Analysis', color: 'from-amber-500 to-orange-500' },
                  { icon: Shield, text: 'Allergy Alerts', color: 'from-red-500 to-pink-500' },
                  { icon: TrendingUp, text: 'Health Insights', color: 'from-emerald-500 to-cyan-500' },
                ].map((feature, i) => (
                  <motion.div
                    key={feature.text}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center gap-2 px-4 py-2 bg-white/60 dark:bg-zinc-800/60 backdrop-blur-sm rounded-full border border-surface-200/50 dark:border-zinc-700/50 shadow-sm"
                  >
                    <div className={`w-6 h-6 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center`}>
                      <feature.icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm font-medium text-surface-700 dark:text-zinc-300">{feature.text}</span>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="w-full max-w-2xl"
              >
                <ExamplePrompts onSelect={handleAnalyze} />
              </motion.div>
              
              {!hasPreferences && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowPreferences(true)}
                  className="mt-10 px-6 py-3 bg-gradient-to-r from-primary-50 to-emerald-50 dark:from-primary-900/20 dark:to-emerald-900/20 text-primary-700 dark:text-primary-300 rounded-xl font-medium text-sm flex items-center gap-2 border border-primary-200/50 dark:border-primary-800/50 hover:shadow-lg hover:shadow-primary-500/10 transition-all duration-300"
                >
                  <Settings className="w-4 h-4" />
                  Personalize for your dietary needs
                  <ChevronDown className="w-4 h-4" />
                </motion.button>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="conversation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-6 pb-36"
            >
              {state.messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                  }}
                >
                  {message.role === 'user' ? (
                    <MessageBubble message={message} />
                  ) : message.analysis ? (
                    <AnalysisCard analysis={message.analysis} />
                  ) : (
                    <MessageBubble message={message} />
                  )}
                </motion.div>
              ))}

              {state.isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ThinkingIndicator step={state.currentThinkingStep} />
                </motion.div>
              )}

              {lastAnalysis && !state.isAnalyzing && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <SuggestedQuestions
                    questions={lastAnalysis.suggestedQuestions}
                    onSelect={handleFollowUp}
                  />
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Input Area - Floating */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 z-50"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 25 }}
      >
        {/* Gradient fade overlay */}
        <div className="absolute inset-x-0 -top-20 h-20 bg-gradient-to-t from-surface-50 dark:from-zinc-950 to-transparent pointer-events-none" />
        
        <div className="relative bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-t border-surface-200/50 dark:border-zinc-800/50 shadow-2xl shadow-surface-900/10 dark:shadow-black/20">
          {/* Decorative top line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-transparent via-primary-400 to-transparent" />
          
          <div className="max-w-4xl mx-auto px-4 py-4 sm:py-5">
            <InputArea
              onSubmit={handleAnalyze}
              isLoading={state.isAnalyzing}
              placeholder={hasPreferences 
                ? "Paste ingredients or ask about a product..." 
                : "Paste ingredients, describe a product, or ask a question..."
              }
            />
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xs text-center text-surface-400 dark:text-zinc-500 mt-3 flex items-center justify-center gap-2"
            >
              <Shield className="w-3 h-3" />
              <span>FoodLens provides general information, not medical advice.</span>
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Preferences Panel */}
      <UserPreferences
        preferences={state.userContext}
        onUpdate={handleUpdatePreferences}
        isOpen={showPreferences}
        onClose={() => setShowPreferences(false)}
      />
    </div>
  )
}
