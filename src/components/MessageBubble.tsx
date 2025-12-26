'use client'

import { motion } from 'framer-motion'
import { User, Leaf, Copy, Check } from 'lucide-react'
import { Message } from '@/types'
import { cn, formatTimestamp } from '@/lib/utils'
import { useState } from 'react'

interface MessageBubbleProps {
  message: Message
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className={cn(
      "flex gap-3 group",
      isUser ? "justify-end" : "justify-start"
    )}>
      {!isUser && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gradient-to-br from-primary-400 via-primary-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-primary-500/20"
        >
          <Leaf className="w-5 h-5 text-white" />
        </motion.div>
      )}
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={cn(
          "relative max-w-[85%] sm:max-w-[75%] px-4 py-3 rounded-2xl",
          isUser
            ? "bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-br-md shadow-lg shadow-primary-500/20"
            : "bg-white dark:bg-zinc-900 text-surface-800 dark:text-zinc-200 rounded-tl-md shadow-xl shadow-surface-900/5 dark:shadow-black/10 border border-surface-100 dark:border-zinc-800"
        )}
      >
        {/* Copy button for AI messages */}
        {!isUser && (
          <motion.button
            initial={{ opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleCopy}
            className="absolute -right-2 -top-2 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-white dark:bg-zinc-800 rounded-lg shadow-md border border-surface-200 dark:border-zinc-700"
          >
            {copied ? (
              <Check className="w-3 h-3 text-green-500" />
            ) : (
              <Copy className="w-3 h-3 text-surface-400" />
            )}
          </motion.button>
        )}

        <p className="text-sm leading-relaxed whitespace-pre-wrap">
          {message.content}
        </p>
        <p className={cn(
          "text-xs mt-2 flex items-center gap-1",
          isUser ? "text-primary-200" : "text-surface-400 dark:text-zinc-500"
        )}>
          {formatTimestamp(message.timestamp)}
        </p>
      </motion.div>

      {isUser && (
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex-shrink-0 w-10 h-10 rounded-2xl bg-gradient-to-br from-surface-200 to-surface-300 dark:from-zinc-700 dark:to-zinc-800 flex items-center justify-center shadow-lg"
        >
          <User className="w-5 h-5 text-surface-600 dark:text-zinc-400" />
        </motion.div>
      )}
    </div>
  )
}
