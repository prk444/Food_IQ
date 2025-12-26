import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
}

export function formatTimestamp(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date)
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 3) + '...'
}

export function getConfidenceEmoji(confidence: string): string {
  switch (confidence) {
    case 'high': return '🟢'
    case 'medium': return '🟡'
    case 'low': return '🟠'
    case 'uncertain': return '🔴'
    default: return '⚪'
  }
}

export function getConfidenceLabel(confidence: string): string {
  switch (confidence) {
    case 'high': return 'Well-established'
    case 'medium': return 'Generally accepted'
    case 'low': return 'Limited evidence'
    case 'uncertain': return 'Uncertain/Debated'
    default: return 'Unknown'
  }
}

export function getConcernColor(concern: string): string {
  switch (concern) {
    case 'none': return 'text-green-600 dark:text-green-400'
    case 'minimal': return 'text-green-500 dark:text-green-400'
    case 'moderate': return 'text-yellow-600 dark:text-yellow-400'
    case 'notable': return 'text-orange-500 dark:text-orange-400'
    case 'significant': return 'text-red-500 dark:text-red-400'
    default: return 'text-gray-500'
  }
}

export function getConcernBgColor(concern: string): string {
  switch (concern) {
    case 'none': return 'bg-green-50 dark:bg-green-900/20'
    case 'minimal': return 'bg-green-50 dark:bg-green-900/20'
    case 'moderate': return 'bg-yellow-50 dark:bg-yellow-900/20'
    case 'notable': return 'bg-orange-50 dark:bg-orange-900/20'
    case 'significant': return 'bg-red-50 dark:bg-red-900/20'
    default: return 'bg-gray-50 dark:bg-gray-900/20'
  }
}
