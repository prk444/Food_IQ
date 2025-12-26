'use client'

import { motion } from 'framer-motion'
import { Scan, FileText, Zap, Sparkles, ArrowRight, Coffee, Cookie, Salad } from 'lucide-react'

interface ExamplePromptsProps {
  onSelect: (prompt: string) => void
}

const examples = [
  {
    icon: Coffee,
    label: 'Energy Drink',
    subtitle: 'Check caffeine & additives',
    prompt: 'Carbonated Water, High Fructose Corn Syrup, Caramel Color, Phosphoric Acid, Natural Flavors, Caffeine',
    gradient: 'from-blue-500 to-cyan-500',
    bgGradient: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800/50'
  },
  {
    icon: Cookie,
    label: 'Protein Bar',
    subtitle: 'Analyze supplements',
    prompt: 'Protein Blend (Whey Protein Isolate, Milk Protein Isolate), Soluble Corn Fiber, Almonds, Water, Erythritol, Natural Flavors, Palm Kernel Oil, Cocoa Butter, Unsweetened Chocolate, Calcium Carbonate, Salt, Sucralose, Soy Lecithin, Steviol Glycosides',
    gradient: 'from-amber-500 to-orange-500',
    bgGradient: 'from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
    borderColor: 'border-amber-200 dark:border-amber-800/50'
  },
  {
    icon: Salad,
    label: 'Breakfast Cereal',
    subtitle: 'Understand nutrition',
    prompt: 'Whole Grain Oats, Sugar, Corn Starch, Honey, Salt, Tripotassium Phosphate, Canola Oil, Natural Flavor, Vitamin E (Mixed Tocopherols) Added to Preserve Freshness',
    gradient: 'from-green-500 to-emerald-500',
    bgGradient: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20',
    borderColor: 'border-green-200 dark:border-green-800/50'
  }
]

export default function ExamplePrompts({ onSelect }: ExamplePromptsProps) {
  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-center gap-2 mb-6"
      >
        <Sparkles className="w-4 h-4 text-primary-500" />
        <p className="text-sm font-medium text-surface-600 dark:text-zinc-400">
          Try an example to get started
        </p>
      </motion.div>

      <div className="grid gap-3 sm:grid-cols-3">
        {examples.map((example, index) => (
          <motion.button
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + index * 0.1 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(example.prompt)}
            className={`group relative flex flex-col p-4 sm:p-5 bg-gradient-to-br ${example.bgGradient} rounded-2xl border ${example.borderColor} hover:shadow-lg hover:shadow-surface-900/5 dark:hover:shadow-black/10 transition-all duration-300 text-left overflow-hidden`}
          >
            {/* Decorative gradient orb */}
            <div className={`absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br ${example.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
            
            {/* Icon */}
            <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${example.gradient} flex items-center justify-center shadow-lg mb-3`}>
              <example.icon className="w-6 h-6 text-white" />
            </div>

            {/* Text content */}
            <div className="relative flex-1">
              <h3 className="font-semibold text-surface-800 dark:text-zinc-200 mb-1 group-hover:text-surface-900 dark:group-hover:text-white transition-colors">
                {example.label}
              </h3>
              <p className="text-xs text-surface-500 dark:text-zinc-500 mb-3">
                {example.subtitle}
              </p>
              <p className="text-xs text-surface-400 dark:text-zinc-600 line-clamp-2 leading-relaxed">
                {example.prompt.slice(0, 60)}...
              </p>
            </div>

            {/* Arrow indicator */}
            <motion.div 
              className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
              initial={{ x: -5 }}
              whileHover={{ x: 0 }}
            >
              <ArrowRight className={`w-4 h-4 bg-gradient-to-r ${example.gradient} bg-clip-text text-surface-400`} />
            </motion.div>
          </motion.button>
        ))}
      </div>

      {/* Or divider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex items-center gap-4 mt-8"
      >
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-surface-200 dark:via-zinc-700 to-transparent" />
        <span className="text-xs font-medium text-surface-400 dark:text-zinc-500 uppercase tracking-wider">
          or paste your own
        </span>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-surface-200 dark:via-zinc-700 to-transparent" />
      </motion.div>
    </div>
  )
}
