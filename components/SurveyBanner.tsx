'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ClipboardList, ExternalLink, X } from 'lucide-react'

const SURVEY_URL = 'https://forms.gle/FV9jSaPZtdjW73Yh9'
const STORAGE_KEY = 'ob-dismissed-survey-banner'

export function SurveyBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        setVisible(true)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  const handleDismiss = () => {
    setVisible(false)
    try {
      localStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // localStorage unavailable — silently ignore
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Community survey announcement"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.2 }}
          className="relative overflow-hidden border-b border-border bg-card/95 backdrop-blur-md"
        >
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(34,211,238,0.08),transparent_40%,rgba(244,114,182,0.08))]" />
          <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex flex-1 flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                <ClipboardList className="h-3.5 w-3.5" aria-hidden="true" />
                Designer Survey
              </span>
              <p className="text-xs sm:text-sm font-medium text-foreground/90">
                We&apos;re building a new platform for designers. Share your input in our ongoing survey.
              </p>
              <a
                href={SURVEY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-3 py-1 text-xs font-semibold text-background transition-opacity hover:opacity-85 shrink-0"
              >
                Take Survey
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss survey banner"
              title="Dismiss survey banner"
              className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground shrink-0"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
