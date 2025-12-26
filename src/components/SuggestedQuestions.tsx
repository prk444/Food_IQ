'use client'

import { motion } from 'framer-motion'
import { MessageCircle, Sparkles, ArrowRight } from 'lucide-react'

interface SuggestedQuestionsProps {
  questions: string[]
  onSelect: (question: string) => void
}

export default function SuggestedQuestions({ questions, onSelect }: SuggestedQuestionsProps) {
  if (!questions || questions.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 25 }}
      className="mt-6"
    >
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3 }}
        className="flex items-center gap-2 mb-4"
      >
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary-100 to-emerald-100 dark:from-primary-900/30 dark:to-emerald-900/30 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-400" />
        </div>
        <p className="text-sm font-semibold text-surface-700 dark:text-zinc-300">
          Continue exploring
        </p>
      </motion.div>

      {/* Questions grid */}
      <div className="flex flex-wrap gap-2">
        {questions.map((question, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ 
              delay: 0.35 + index * 0.08,
              type: "spring",
              stiffness: 200,
              damping: 20
            }}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(question)}
            className="group relative px-4 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-surface-200 dark:border-zinc-700 rounded-xl hover:border-primary-300 dark:hover:border-primary-600 hover:shadow-md hover:shadow-primary-500/5 transition-all duration-300 text-surface-700 dark:text-zinc-300 overflow-hidden"
          >
            {/* Hover gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-50/0 via-primary-50/50 to-emerald-50/0 dark:from-primary-900/0 dark:via-primary-900/20 dark:to-emerald-900/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            
            {/* Content */}
            <span className="relative flex items-center gap-2">
              <MessageCircle className="w-3.5 h-3.5 text-surface-400 dark:text-zinc-500 group-hover:text-primary-500 transition-colors" />
              <span className="group-hover:text-surface-900 dark:group-hover:text-white transition-colors">
                {question}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-surface-300 dark:text-zinc-600 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-primary-500 transition-all" />
            </span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
