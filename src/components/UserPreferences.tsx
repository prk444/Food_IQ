'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Settings, 
  X, 
  Heart, 
  AlertTriangle, 
  Leaf, 
  Wheat,
  Milk,
  Fish,
  Egg,
  Nut,
  Check,
  Sparkles,
  Shield,
  Target
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { UserContext } from '@/types'

interface UserPreferencesProps {
  preferences: UserContext
  onUpdate: (preferences: UserContext) => void
  isOpen: boolean
  onClose: () => void
}

const dietaryOptions = [
  { id: 'vegetarian', label: 'Vegetarian', icon: Leaf, color: 'text-green-500' },
  { id: 'vegan', label: 'Vegan', icon: Leaf, color: 'text-emerald-500' },
  { id: 'keto', label: 'Keto', icon: Wheat, color: 'text-amber-500' },
  { id: 'low-sodium', label: 'Low Sodium', icon: Heart, color: 'text-red-500' },
  { id: 'low-sugar', label: 'Low Sugar', icon: Heart, color: 'text-pink-500' },
  { id: 'gluten-free', label: 'Gluten Free', icon: Wheat, color: 'text-orange-500' },
]

const allergyOptions = [
  { id: 'dairy', label: 'Dairy', icon: Milk },
  { id: 'gluten', label: 'Gluten', icon: Wheat },
  { id: 'nuts', label: 'Tree Nuts', icon: Nut },
  { id: 'peanuts', label: 'Peanuts', icon: Nut },
  { id: 'soy', label: 'Soy', icon: Leaf },
  { id: 'eggs', label: 'Eggs', icon: Egg },
  { id: 'fish', label: 'Fish', icon: Fish },
  { id: 'shellfish', label: 'Shellfish', icon: Fish },
]

const healthGoalOptions = [
  { id: 'weight-loss', label: 'Weight Loss', emoji: '🏃' },
  { id: 'muscle-gain', label: 'Muscle Building', emoji: '💪' },
  { id: 'heart-health', label: 'Heart Health', emoji: '❤️' },
  { id: 'digestive-health', label: 'Digestive Health', emoji: '🌿' },
  { id: 'blood-sugar', label: 'Blood Sugar', emoji: '📊' },
  { id: 'clean-eating', label: 'Clean Eating', emoji: '✨' },
]

export default function UserPreferences({ preferences, onUpdate, isOpen, onClose }: UserPreferencesProps) {
  const [localPrefs, setLocalPrefs] = useState<UserContext>(preferences)

  useEffect(() => {
    setLocalPrefs(preferences)
  }, [preferences])

  const toggleDietary = (id: string) => {
    setLocalPrefs(prev => ({
      ...prev,
      dietaryPreferences: prev.dietaryPreferences?.includes(id)
        ? prev.dietaryPreferences.filter(p => p !== id)
        : [...(prev.dietaryPreferences || []), id]
    }))
  }

  const toggleAllergy = (id: string) => {
    setLocalPrefs(prev => ({
      ...prev,
      allergies: prev.allergies?.includes(id)
        ? prev.allergies.filter(a => a !== id)
        : [...(prev.allergies || []), id]
    }))
  }

  const toggleGoal = (id: string) => {
    setLocalPrefs(prev => ({
      ...prev,
      healthGoals: prev.healthGoals?.includes(id)
        ? prev.healthGoals.filter(g => g !== id)
        : [...(prev.healthGoals || []), id]
    }))
  }

  const handleSave = () => {
    onUpdate(localPrefs)
    onClose()
  }

  const totalSelections = 
    (localPrefs.dietaryPreferences?.length || 0) + 
    (localPrefs.allergies?.length || 0) + 
    (localPrefs.healthGoals?.length || 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white dark:bg-zinc-950 z-50 shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="relative bg-gradient-to-r from-primary-500 to-emerald-500 px-6 py-6">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl" />
              
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Settings className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      Your Preferences
                    </h2>
                    <p className="text-sm text-white/70">Personalize your experience</p>
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  className="p-2 hover:bg-white/20 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-white" />
                </motion.button>
              </div>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto">
              <div className="p-6 space-y-8">
                {/* Info Card */}
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-gradient-to-br from-primary-50 to-emerald-50 dark:from-primary-900/20 dark:to-emerald-900/20 rounded-2xl p-4 border border-primary-100 dark:border-primary-900/30"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/40 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                    </div>
                    <p className="text-sm text-primary-800 dark:text-primary-300 leading-relaxed">
                      Tell me about your dietary needs and I'll tailor every analysis to what matters most to you.
                    </p>
                  </div>
                </motion.div>

                {/* Dietary Preferences */}
                <motion.section
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <h3 className="text-sm font-bold text-surface-800 dark:text-zinc-200 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                      <Leaf className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                    </div>
                    Dietary Preferences
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {dietaryOptions.map((option, index) => (
                      <motion.button
                        key={option.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + index * 0.03 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleDietary(option.id)}
                        className={cn(
                          "flex items-center gap-2.5 px-3 py-3 rounded-xl border-2 transition-all text-left",
                          localPrefs.dietaryPreferences?.includes(option.id)
                            ? "border-primary-500 bg-primary-50 dark:bg-primary-900/30"
                            : "border-surface-200 dark:border-zinc-800 hover:border-surface-300 dark:hover:border-zinc-700"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                          localPrefs.dietaryPreferences?.includes(option.id)
                            ? "bg-primary-500 text-white"
                            : "bg-surface-100 dark:bg-zinc-800"
                        )}>
                          {localPrefs.dietaryPreferences?.includes(option.id) ? (
                            <Check className="w-4 h-4" />
                          ) : (
                            <option.icon className={cn("w-4 h-4", option.color)} />
                          )}
                        </div>
                        <span className={cn(
                          "text-sm font-medium",
                          localPrefs.dietaryPreferences?.includes(option.id)
                            ? "text-primary-700 dark:text-primary-300"
                            : "text-surface-700 dark:text-zinc-300"
                        )}>
                          {option.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.section>

                {/* Allergies */}
                <motion.section
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <h3 className="text-sm font-bold text-surface-800 dark:text-zinc-200 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                      <Shield className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                    </div>
                    Allergies & Intolerances
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {allergyOptions.map((option, index) => (
                      <motion.button
                        key={option.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.03 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggleAllergy(option.id)}
                        className={cn(
                          "flex items-center gap-2.5 px-3 py-3 rounded-xl border-2 transition-all text-left",
                          localPrefs.allergies?.includes(option.id)
                            ? "border-red-500 bg-red-50 dark:bg-red-900/20"
                            : "border-surface-200 dark:border-zinc-800 hover:border-surface-300 dark:hover:border-zinc-700"
                        )}
                      >
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                          localPrefs.allergies?.includes(option.id)
                            ? "bg-red-500 text-white"
                            : "bg-surface-100 dark:bg-zinc-800"
                        )}>
                          {localPrefs.allergies?.includes(option.id) ? (
                            <AlertTriangle className="w-4 h-4" />
                          ) : (
                            <option.icon className="w-4 h-4 text-surface-400 dark:text-zinc-500" />
                          )}
                        </div>
                        <span className={cn(
                          "text-sm font-medium",
                          localPrefs.allergies?.includes(option.id)
                            ? "text-red-700 dark:text-red-300"
                            : "text-surface-700 dark:text-zinc-300"
                        )}>
                          {option.label}
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.section>

                {/* Health Goals */}
                <motion.section
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <h3 className="text-sm font-bold text-surface-800 dark:text-zinc-200 mb-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
                      <Target className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    </div>
                    Health Goals
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {healthGoalOptions.map((option, index) => (
                      <motion.button
                        key={option.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.03 }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => toggleGoal(option.id)}
                        className={cn(
                          "px-4 py-2.5 rounded-full border-2 transition-all text-sm font-medium flex items-center gap-2",
                          localPrefs.healthGoals?.includes(option.id)
                            ? "border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300"
                            : "border-surface-200 dark:border-zinc-800 hover:border-surface-300 dark:hover:border-zinc-700 text-surface-600 dark:text-zinc-400"
                        )}
                      >
                        <span>{option.emoji}</span>
                        {option.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.section>
              </div>
            </div>

            {/* Save Button - Sticky footer */}
            <div className="bg-white dark:bg-zinc-950 border-t border-surface-200 dark:border-zinc-800 px-6 py-4">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                onClick={handleSave}
                className="w-full py-4 bg-gradient-to-r from-primary-500 to-emerald-500 hover:from-primary-600 hover:to-emerald-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-primary-500/25 flex items-center justify-center gap-2"
              >
                <Check className="w-5 h-5" />
                Save Preferences
                {totalSelections > 0 && (
                  <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">
                    {totalSelections} selected
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
