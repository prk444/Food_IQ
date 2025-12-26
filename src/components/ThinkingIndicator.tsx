'use client'

import { motion } from 'framer-motion'
import { Leaf, Sparkles, Brain, Search, FileSearch, Lightbulb, CheckCircle } from 'lucide-react'

interface ThinkingIndicatorProps {
  step?: string
}

const thinkingSteps = [
  { icon: Search, label: 'Reading ingredients...' },
  { icon: FileSearch, label: 'Analyzing compounds...' },
  { icon: Brain, label: 'Processing health data...' },
  { icon: Lightbulb, label: 'Generating insights...' },
]

export default function ThinkingIndicator({ step }: ThinkingIndicatorProps) {
  // Determine which step we're on based on the step text
  const currentStepIndex = step 
    ? thinkingSteps.findIndex(s => step.toLowerCase().includes(s.label.toLowerCase().split('...')[0].toLowerCase()))
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 20 }}
      className="flex gap-4"
    >
      {/* AI Avatar */}
      <div className="flex-shrink-0 relative">
        <motion.div 
          className="w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-400 via-primary-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-primary-500/25"
          animate={{ 
            boxShadow: [
              '0 10px 25px -5px rgba(34, 197, 94, 0.25)',
              '0 10px 25px -5px rgba(34, 197, 94, 0.4)',
              '0 10px 25px -5px rgba(34, 197, 94, 0.25)'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Leaf className="w-5 h-5 text-white" />
        </motion.div>
        
        {/* Animated rings */}
        <motion.div
          className="absolute inset-0 rounded-2xl border-2 border-primary-400/30"
          animate={{ scale: [1, 1.3, 1.5], opacity: [0.5, 0.2, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
      
      {/* Content Card */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-2xl rounded-tl-md px-5 py-4 shadow-xl shadow-surface-900/5 dark:shadow-black/20 border border-surface-100 dark:border-zinc-800 max-w-md overflow-hidden">
        {/* Shimmer overlay */}
        <div className="absolute inset-0 overflow-hidden rounded-2xl">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-primary-500/5 to-transparent -skew-x-12"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 0.5 }}
          />
        </div>

        <div className="relative">
          {/* Header */}
          <div className="flex items-center gap-3 mb-4">
            <div className="relative">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Brain className="w-5 h-5 text-primary-500" />
              </motion.div>
              <motion.div
                className="absolute -top-1 -right-1"
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [1, 0.5, 1]
                }}
                transition={{ 
                  duration: 1,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
              </motion.div>
            </div>
            
            <div className="flex-1">
              <p className="text-sm font-semibold text-surface-800 dark:text-zinc-200">
                {step || 'Analyzing...'}
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="space-y-2">
            {thinkingSteps.map((stepItem, index) => {
              const isActive = index === currentStepIndex || (currentStepIndex === -1 && index === 0)
              const isComplete = index < currentStepIndex

              return (
                <motion.div
                  key={stepItem.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    isComplete 
                      ? 'bg-green-100 dark:bg-green-900/30' 
                      : isActive 
                      ? 'bg-primary-100 dark:bg-primary-900/30'
                      : 'bg-surface-100 dark:bg-zinc-800'
                  }`}>
                    {isComplete ? (
                      <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                    ) : (
                      <stepItem.icon className={`w-3.5 h-3.5 ${
                        isActive ? 'text-primary-500' : 'text-surface-400 dark:text-zinc-500'
                      }`} />
                    )}
                  </div>
                  <span className={`text-xs font-medium transition-colors ${
                    isComplete 
                      ? 'text-green-600 dark:text-green-400' 
                      : isActive 
                      ? 'text-primary-600 dark:text-primary-400'
                      : 'text-surface-400 dark:text-zinc-500'
                  }`}>
                    {stepItem.label}
                  </span>
                  
                  {isActive && (
                    <motion.div 
                      className="flex gap-0.5 ml-auto"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-primary-400"
                          animate={{
                            scale: [0.8, 1, 0.8],
                            opacity: [0.4, 1, 0.4]
                          }}
                          transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            delay: i * 0.15,
                            ease: "easeInOut"
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </motion.div>
              )
            })}
          </div>

          {/* Bottom progress bar */}
          <div className="mt-4 h-1 bg-surface-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary-400 to-emerald-400 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 8, ease: "easeInOut" }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
