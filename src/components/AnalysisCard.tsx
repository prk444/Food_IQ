'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { 
  Leaf, 
  AlertCircle, 
  CheckCircle, 
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Info,
  Sparkles,
  Shield,
  TrendingUp,
  AlertTriangle,
  Beaker,
  Award,
  Eye
} from 'lucide-react'
import { useState } from 'react'
import { AnalysisResult, IngredientInsight } from '@/types'
import { cn, getConfidenceEmoji, getConfidenceLabel, getConcernColor, getConcernBgColor } from '@/lib/utils'

interface AnalysisCardProps {
  analysis: AnalysisResult
}

export default function AnalysisCard({ analysis }: AnalysisCardProps) {
  const [expandedIngredients, setExpandedIngredients] = useState<Set<string>>(new Set())
  const [showAllIngredients, setShowAllIngredients] = useState(false)
  const [activeTab, setActiveTab] = useState<'summary' | 'details'>('summary')

  const toggleIngredient = (name: string) => {
    setExpandedIngredients(prev => {
      const next = new Set(prev)
      if (next.has(name)) {
        next.delete(name)
      } else {
        next.add(name)
      }
      return next
    })
  }

  const visibleIngredients = showAllIngredients 
    ? analysis.ingredients 
    : analysis.ingredients.slice(0, 5)

  // Count ingredients by concern level
  const concernCounts = {
    safe: analysis.ingredients.filter(i => i.concern === 'none' || i.concern === 'minimal').length,
    moderate: analysis.ingredients.filter(i => i.concern === 'moderate').length,
    notable: analysis.ingredients.filter(i => i.concern === 'notable' || i.concern === 'significant').length,
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="space-y-4"
    >
      {/* Main Assessment Card */}
      <div className="relative bg-white dark:bg-zinc-900 rounded-3xl shadow-xl shadow-surface-900/5 dark:shadow-black/20 border border-surface-100 dark:border-zinc-800 overflow-hidden">
        {/* Decorative gradient background */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary-400/10 via-emerald-400/10 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-amber-400/10 via-orange-400/5 to-transparent blur-2xl pointer-events-none" />
        
        {/* Header */}
        <div className="relative px-5 sm:px-6 py-5 border-b border-surface-100/80 dark:border-zinc-800">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <motion.div 
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                className="relative"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-400 via-primary-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <motion.div 
                  className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-amber-400 to-orange-500 rounded-lg flex items-center justify-center shadow-md"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <Award className="w-3.5 h-3.5 text-white" />
                </motion.div>
              </motion.div>
              <div>
                <motion.h3 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                  className="font-bold text-lg text-surface-900 dark:text-white"
                >
                  {analysis.productName || 'Analysis Complete'}
                </motion.h3>
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-2 mt-1"
                >
                  <span className="text-lg">{getConfidenceEmoji(analysis.overallAssessment.confidence)}</span>
                  <span className="text-sm text-surface-500 dark:text-zinc-400 font-medium">
                    {getConfidenceLabel(analysis.overallAssessment.confidence)}
                  </span>
                </motion.div>
              </div>
            </div>

            {/* Quick Stats */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25 }}
              className="hidden sm:flex items-center gap-2"
            >
              <div className="px-3 py-1.5 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-xs font-semibold text-green-700 dark:text-green-400">{concernCounts.safe}</span>
              </div>
              {concernCounts.moderate > 0 && (
                <div className="px-3 py-1.5 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-amber-500" />
                  <span className="text-xs font-semibold text-amber-700 dark:text-amber-400">{concernCounts.moderate}</span>
                </div>
              )}
              {concernCounts.notable > 0 && (
                <div className="px-3 py-1.5 bg-red-50 dark:bg-red-900/20 rounded-full flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span className="text-xs font-semibold text-red-700 dark:text-red-400">{concernCounts.notable}</span>
                </div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Key Takeaway - Hero Section */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative px-5 sm:px-6 py-5 bg-gradient-to-r from-primary-50/80 via-emerald-50/50 to-transparent dark:from-primary-900/20 dark:via-emerald-900/10 dark:to-transparent"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center flex-shrink-0">
              <TrendingUp className="w-4 h-4 text-primary-600 dark:text-primary-400" />
            </div>
            <div>
              <p className="text-xs font-semibold text-primary-600 dark:text-primary-400 uppercase tracking-wide mb-1">
                Key Takeaway
              </p>
              <p className="text-base font-medium text-surface-800 dark:text-zinc-200 leading-relaxed">
                {analysis.overallAssessment.keyTakeaway}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="px-5 sm:px-6 pt-4">
          <div className="flex gap-1 p-1 bg-surface-100/80 dark:bg-zinc-800/80 rounded-xl">
            <button
              onClick={() => setActiveTab('summary')}
              className={cn(
                "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200",
                activeTab === 'summary'
                  ? "bg-white dark:bg-zinc-700 text-surface-900 dark:text-white shadow-sm"
                  : "text-surface-500 dark:text-zinc-400 hover:text-surface-700 dark:hover:text-zinc-300"
              )}
            >
              <span className="flex items-center justify-center gap-2">
                <Eye className="w-4 h-4" />
                Summary
              </span>
            </button>
            <button
              onClick={() => setActiveTab('details')}
              className={cn(
                "flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-200",
                activeTab === 'details'
                  ? "bg-white dark:bg-zinc-700 text-surface-900 dark:text-white shadow-sm"
                  : "text-surface-500 dark:text-zinc-400 hover:text-surface-700 dark:hover:text-zinc-300"
              )}
            >
              <span className="flex items-center justify-center gap-2">
                <Beaker className="w-4 h-4" />
                Details
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'summary' ? (
            <motion.div
              key="summary"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="px-5 sm:px-6 py-5"
            >
              {/* Summary */}
              <p className="text-surface-700 dark:text-zinc-300 leading-relaxed mb-6">
                {analysis.overallAssessment.summary}
              </p>

              {/* Highlights */}
              <div className="space-y-4">
                {analysis.highlights.positive.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex gap-4 p-4 bg-green-50/80 dark:bg-green-900/10 rounded-2xl border border-green-100 dark:border-green-900/30"
                  >
                    <div className="w-10 h-10 rounded-xl bg-green-100 dark:bg-green-900/40 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-800 dark:text-green-300 mb-2">Good to know</p>
                      <ul className="space-y-1.5">
                        {analysis.highlights.positive.map((item, i) => (
                          <motion.li 
                            key={i}
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.15 + i * 0.05 }}
                            className="text-sm text-green-700 dark:text-green-300/80 flex items-start gap-2"
                          >
                            <span className="text-green-500 mt-1">✓</span>
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}

                {analysis.highlights.watchFor.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex gap-4 p-4 bg-amber-50/80 dark:bg-amber-900/10 rounded-2xl border border-amber-100 dark:border-amber-900/30"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2">Worth noting</p>
                      <ul className="space-y-1.5">
                        {analysis.highlights.watchFor.map((item, i) => (
                          <motion.li 
                            key={i}
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.25 + i * 0.05 }}
                            className="text-sm text-amber-700 dark:text-amber-300/80 flex items-start gap-2"
                          >
                            <span className="text-amber-500 mt-1">!</span>
                            {item}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="py-2"
            >
              {/* Ingredients Detail */}
              {analysis.ingredients.length > 0 && (
                <div className="divide-y divide-surface-100 dark:divide-zinc-800">
                  {visibleIngredients.map((ingredient, index) => (
                    <IngredientRow
                      key={ingredient.name}
                      ingredient={ingredient}
                      isExpanded={expandedIngredients.has(ingredient.name)}
                      onToggle={() => toggleIngredient(ingredient.name)}
                      delay={index * 0.03}
                    />
                  ))}
                </div>
              )}

              {analysis.ingredients.length > 5 && (
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setShowAllIngredients(!showAllIngredients)}
                  className="w-full px-6 py-4 text-sm text-primary-600 dark:text-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/10 transition-all flex items-center justify-center gap-2 font-medium"
                >
                  {showAllIngredients ? (
                    <>Show less <ChevronUp className="w-4 h-4" /></>
                  ) : (
                    <>
                      Show all {analysis.ingredients.length} ingredients 
                      <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </motion.button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Uncertainties */}
      {analysis.uncertainties.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-surface-50/80 dark:bg-zinc-900/50 rounded-2xl p-5 border border-surface-200/80 dark:border-zinc-800 backdrop-blur-sm"
        >
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl bg-surface-200/80 dark:bg-zinc-800 flex items-center justify-center flex-shrink-0">
              <HelpCircle className="w-5 h-5 text-surface-500 dark:text-zinc-400" />
            </div>
            <div>
              <p className="text-sm font-semibold text-surface-600 dark:text-zinc-400 mb-2">
                Things I'm less certain about
              </p>
              <ul className="space-y-1.5">
                {analysis.uncertainties.map((item, i) => (
                  <li key={i} className="text-sm text-surface-500 dark:text-zinc-500 flex items-start gap-2">
                    <span className="text-surface-400">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  )
}

interface IngredientRowProps {
  ingredient: IngredientInsight
  isExpanded: boolean
  onToggle: () => void
  delay: number
}

function IngredientRow({ ingredient, isExpanded, onToggle, delay }: IngredientRowProps) {
  const concernStyles = {
    none: { bg: 'bg-green-500', ring: 'ring-green-500/20', glow: 'shadow-green-500/20' },
    minimal: { bg: 'bg-green-500', ring: 'ring-green-500/20', glow: 'shadow-green-500/20' },
    moderate: { bg: 'bg-amber-500', ring: 'ring-amber-500/20', glow: 'shadow-amber-500/20' },
    notable: { bg: 'bg-orange-500', ring: 'ring-orange-500/20', glow: 'shadow-orange-500/20' },
    significant: { bg: 'bg-red-500', ring: 'ring-red-500/20', glow: 'shadow-red-500/20' },
  }

  const style = concernStyles[ingredient.concern] || concernStyles.moderate

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay }}
    >
      <motion.button
        whileHover={{ backgroundColor: 'rgba(0,0,0,0.02)' }}
        whileTap={{ scale: 0.995 }}
        onClick={onToggle}
        className="w-full px-5 sm:px-6 py-4 text-left transition-colors"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ scale: isExpanded ? 1.1 : 1 }}
              className={cn(
                "w-3 h-3 rounded-full ring-4",
                style.bg,
                style.ring
              )}
            />
            <div>
              <p className="font-medium text-surface-800 dark:text-zinc-200">
                {ingredient.name}
              </p>
              {ingredient.commonName && ingredient.commonName !== ingredient.name && (
                <p className="text-xs text-surface-500 dark:text-zinc-500 mt-0.5">
                  Also known as: {ingredient.commonName}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-base">{getConfidenceEmoji(ingredient.confidence)}</span>
            <motion.div
              animate={{ rotate: isExpanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="w-5 h-5 text-surface-400 dark:text-zinc-500" />
            </motion.div>
          </div>
        </div>
      </motion.button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className={cn(
              "px-5 sm:px-6 pb-5 ml-7",
              getConcernBgColor(ingredient.concern)
            )}>
              <div className="pl-5 border-l-2 border-surface-200 dark:border-zinc-700 space-y-3">
                <p className="text-sm text-surface-700 dark:text-zinc-300 leading-relaxed">
                  {ingredient.summary}
                </p>
                
                <div className="flex items-start gap-3 p-3 bg-surface-50/80 dark:bg-zinc-800/50 rounded-xl">
                  <Info className="w-4 h-4 text-surface-400 dark:text-zinc-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-surface-600 dark:text-zinc-400 leading-relaxed">
                    {ingredient.reasoning}
                  </p>
                </div>

                {ingredient.considerations && ingredient.considerations.length > 0 && (
                  <div className="pt-3 border-t border-surface-200/50 dark:border-zinc-700/50">
                    <p className="text-xs font-semibold text-surface-500 dark:text-zinc-500 uppercase tracking-wide mb-2">
                      Considerations
                    </p>
                    <ul className="space-y-1">
                      {ingredient.considerations.map((c, i) => (
                        <li key={i} className="text-sm text-surface-600 dark:text-zinc-400 flex items-start gap-2">
                          <span className="text-surface-400">→</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-semibold",
                    ingredient.concern === 'none' || ingredient.concern === 'minimal'
                      ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                      : ingredient.concern === 'moderate'
                      ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                      : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                  )}>
                    {ingredient.concern} concern
                  </span>
                  <span className="text-xs text-surface-400 dark:text-zinc-500 flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    {getConfidenceLabel(ingredient.confidence)}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
