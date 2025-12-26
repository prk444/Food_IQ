'use client'

import { motion } from 'framer-motion'
import { Scale, ArrowRight, Sparkles } from 'lucide-react'
import { AnalysisResult } from '@/types'
import { cn, getConfidenceEmoji } from '@/lib/utils'

interface ComparisonViewProps {
  products: [AnalysisResult, AnalysisResult]
  onClose: () => void
}

export default function ComparisonView({ products, onClose }: ComparisonViewProps) {
  const [productA, productB] = products

  const compareItems = [
    {
      label: 'Overall Assessment',
      a: productA.overallAssessment.keyTakeaway,
      b: productB.overallAssessment.keyTakeaway,
      confidenceA: productA.overallAssessment.confidence,
      confidenceB: productB.overallAssessment.confidence,
    },
    {
      label: 'Ingredient Count',
      a: `${productA.ingredients.length} ingredients`,
      b: `${productB.ingredients.length} ingredients`,
    },
    {
      label: 'Notable Concerns',
      a: productA.highlights.watchFor.length > 0 
        ? productA.highlights.watchFor[0] 
        : 'None noted',
      b: productB.highlights.watchFor.length > 0 
        ? productB.highlights.watchFor[0] 
        : 'None noted',
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white dark:bg-surface-800 rounded-2xl shadow-lg border border-surface-200 dark:border-surface-700 overflow-hidden"
    >
      <div className="px-5 py-4 border-b border-surface-100 dark:border-surface-700 flex items-center gap-3">
        <Scale className="w-5 h-5 text-primary-500" />
        <h3 className="font-semibold text-surface-900 dark:text-surface-100">
          Product Comparison
        </h3>
      </div>

      <div className="p-5">
        {/* Headers */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
            <p className="font-semibold text-primary-700 dark:text-primary-300">
              {productA.productName || 'Product A'}
            </p>
          </div>
          <div className="text-center p-4 bg-surface-100 dark:bg-surface-700 rounded-xl">
            <p className="font-semibold text-surface-700 dark:text-surface-300">
              {productB.productName || 'Product B'}
            </p>
          </div>
        </div>

        {/* Comparison Rows */}
        <div className="space-y-4">
          {compareItems.map((item, index) => (
            <div key={index} className="border-b border-surface-100 dark:border-surface-700 pb-4">
              <p className="text-xs font-medium text-surface-500 mb-2">{item.label}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-sm text-surface-700 dark:text-surface-300">
                  {item.a}
                  {item.confidenceA && (
                    <span className="ml-1">{getConfidenceEmoji(item.confidenceA)}</span>
                  )}
                </div>
                <div className="text-sm text-surface-700 dark:text-surface-300">
                  {item.b}
                  {item.confidenceB && (
                    <span className="ml-1">{getConfidenceEmoji(item.confidenceB)}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Summary */}
        <div className="mt-6 p-4 bg-gradient-to-r from-primary-50 to-amber-50 dark:from-primary-900/20 dark:to-amber-900/20 rounded-xl">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-primary-500" />
            <p className="text-sm font-medium text-surface-700 dark:text-surface-300">
              Quick Take
            </p>
          </div>
          <p className="text-sm text-surface-600 dark:text-surface-400">
            {productA.ingredients.length < productB.ingredients.length
              ? `${productA.productName || 'Product A'} has fewer ingredients, which often (but not always) indicates less processing.`
              : `${productB.productName || 'Product B'} has fewer ingredients, which often (but not always) indicates less processing.`
            }
            {' '}Consider your specific dietary needs when choosing.
          </p>
        </div>
      </div>

      <div className="px-5 py-4 border-t border-surface-100 dark:border-surface-700">
        <button
          onClick={onClose}
          className="w-full py-2.5 text-sm text-surface-600 dark:text-surface-400 hover:text-surface-800 dark:hover:text-surface-200 transition-colors"
        >
          Close Comparison
        </button>
      </div>
    </motion.div>
  )
}
