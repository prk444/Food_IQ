'use client'

import { useState, useRef, KeyboardEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Camera, Loader2, Sparkles, Image, X, Clipboard, Mic } from 'lucide-react'
import { cn } from '@/lib/utils'

interface InputAreaProps {
  onSubmit: (input: string) => void
  isLoading: boolean
  placeholder?: string
}

export default function InputArea({ onSubmit, isLoading, placeholder }: InputAreaProps) {
  const [input, setInput] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [showAttachMenu, setShowAttachMenu] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const handleSubmit = () => {
    if (input.trim() && !isLoading) {
      onSubmit(input.trim())
      setInput('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value)
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setInput(prev => prev + text)
      textareaRef.current?.focus()
    } catch (err) {
      console.log('Clipboard access denied')
    }
  }

  const characterCount = input.length
  const maxChars = 2000

  return (
    <div className="relative">
      {/* Glow effect when focused */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute -inset-1 bg-gradient-to-r from-primary-400/20 via-emerald-400/20 to-cyan-400/20 rounded-3xl blur-lg pointer-events-none"
          />
        )}
      </AnimatePresence>

      <div className={cn(
        "relative flex items-end gap-2 p-2 sm:p-3 rounded-2xl border-2 transition-all duration-300",
        "bg-white dark:bg-zinc-900",
        isFocused
          ? "border-primary-400 dark:border-primary-500 shadow-lg shadow-primary-500/10"
          : "border-surface-200 dark:border-zinc-700",
      )}>
        {/* Left action buttons */}
        <div className="flex items-center gap-1">
          {/* Camera/Image button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowAttachMenu(!showAttachMenu)}
            className={cn(
              "relative p-2.5 rounded-xl transition-all duration-200",
              showAttachMenu
                ? "bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400"
                : "text-surface-400 hover:text-primary-600 hover:bg-primary-50 dark:hover:text-primary-400 dark:hover:bg-primary-900/20"
            )}
            title="Attach image"
          >
            {showAttachMenu ? <X className="w-5 h-5" /> : <Camera className="w-5 h-5" />}
          </motion.button>

          {/* Paste from clipboard */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handlePaste}
            className={cn(
              "p-2.5 rounded-xl transition-all duration-200",
              "text-surface-400 hover:text-primary-600 hover:bg-primary-50",
              "dark:hover:text-primary-400 dark:hover:bg-primary-900/20"
            )}
            title="Paste from clipboard"
          >
            <Clipboard className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Textarea */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={placeholder || "Paste ingredients, describe a product, or ask a question..."}
            disabled={isLoading}
            rows={1}
            maxLength={maxChars}
            className={cn(
              "w-full resize-none bg-transparent py-2.5 px-2",
              "text-surface-900 dark:text-zinc-100",
              "placeholder:text-surface-400 dark:placeholder:text-zinc-500",
              "focus:outline-none",
              "disabled:opacity-50",
              "text-base"
            )}
            style={{ maxHeight: '200px' }}
          />
        </div>

        {/* Right side - Character count and submit */}
        <div className="flex items-center gap-2">
          {/* Character count */}
          <AnimatePresence>
            {input.length > 100 && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className={cn(
                  "text-xs font-medium tabular-nums hidden sm:block",
                  characterCount > maxChars * 0.9
                    ? "text-red-500"
                    : characterCount > maxChars * 0.7
                    ? "text-amber-500"
                    : "text-surface-400"
                )}
              >
                {characterCount}/{maxChars}
              </motion.span>
            )}
          </AnimatePresence>

          {/* Submit button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSubmit}
            disabled={!input.trim() || isLoading}
            className={cn(
              "relative p-3 rounded-xl transition-all duration-300 overflow-hidden",
              input.trim() && !isLoading
                ? "bg-gradient-to-r from-primary-500 to-emerald-500 text-white shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40"
                : "bg-surface-100 text-surface-400 dark:bg-zinc-800 dark:text-zinc-500"
            )}
          >
            {/* Shimmer effect on active button */}
            {input.trim() && !isLoading && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
            )}
            <span className="relative">
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Attachment menu dropdown */}
      <AnimatePresence>
        {showAttachMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute bottom-full left-0 mb-2 p-2 bg-white dark:bg-zinc-900 rounded-xl shadow-xl border border-surface-200 dark:border-zinc-700 flex gap-2"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-50 dark:bg-zinc-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
              onClick={() => {
                setShowAttachMenu(false)
                // Future: open camera
              }}
            >
              <Camera className="w-4 h-4 text-primary-500" />
              <span className="text-sm font-medium text-surface-700 dark:text-zinc-300">Camera</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-50 dark:bg-zinc-800 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
              onClick={() => {
                setShowAttachMenu(false)
                // Future: open file picker
              }}
            >
              <Image className="w-4 h-4 text-emerald-500" />
              <span className="text-sm font-medium text-surface-700 dark:text-zinc-300">Gallery</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard hint */}
      <AnimatePresence>
        {isFocused && input.trim() && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-6 right-0 text-xs text-surface-400 dark:text-zinc-500 hidden sm:block"
          >
            Press <kbd className="px-1.5 py-0.5 bg-surface-100 dark:bg-zinc-800 rounded text-xs font-mono">Enter</kbd> to send
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
