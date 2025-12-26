'use client'

import { motion } from 'framer-motion'
import { Sparkles, TrendingUp, Shield, Zap } from 'lucide-react'

interface FeatureHighlightProps {
  onGetStarted: () => void
}

export default function FeatureHighlight({ onGetStarted }: FeatureHighlightProps) {
  const features = [
    {
      icon: Sparkles,
      title: 'AI-Powered Analysis',
      description: 'Understands ingredients contextually, not just literally',
      color: 'text-purple-500'
    },
    {
      icon: Shield,
      title: 'Personalized Insights',
      description: 'Tailored to your dietary needs and health goals',
      color: 'text-green-500'
    },
    {
      icon: TrendingUp,
      title: 'Honest Uncertainty',
      description: 'Tells you what science knows and where debates exist',
      color: 'text-blue-500'
    },
    {
      icon: Zap,
      title: 'Instant Understanding',
      description: 'Skip the research – get clarity in seconds',
      color: 'text-amber-500'
    }
  ]

  return (
    <div className="py-12">
      <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="flex gap-4 p-4 bg-white/50 dark:bg-surface-800/50 rounded-xl"
          >
            <div className={`${feature.color} mt-1`}>
              <feature.icon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-medium text-surface-800 dark:text-surface-200">
                {feature.title}
              </h3>
              <p className="text-sm text-surface-500">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center"
      >
        <button
          onClick={onGetStarted}
          className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl font-medium transition-colors shadow-lg shadow-primary-500/20"
        >
          Get Started
        </button>
      </motion.div>
    </div>
  )
}
