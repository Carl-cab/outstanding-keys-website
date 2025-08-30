'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Calendar, ExternalLink, X } from "lucide-react"

// Calendly widget script
const CALENDLY_SCRIPT_SRC = 'https://assets.calendly.com/assets/external/widget.js'
const CALENDLY_URL = 'https://calendly.com/outstandingkeys/piano-service-consultation'

interface CalendlyBookingProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'default' | 'lg'
}

declare global {
  interface Window {
    Calendly?: {
      initInlineWidget: (options: {
        url: string
        parentElement: HTMLElement
        prefill?: Record<string, string | number>
        utm?: Record<string, string>
      }) => void
      closePopupWidget: () => void
      initPopupWidget: (options: { url: string }) => void
    }
  }
}

export default function CalendlyBooking({
  children,
  className = "",
  variant = "default",
  size = "default"
}: CalendlyBookingProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [usePopup, setUsePopup] = useState(false)

  // Load Calendly script
  useEffect(() => {
    const existingScript = document.querySelector(`script[src="${CALENDLY_SCRIPT_SRC}"]`)

    if (!existingScript) {
      const script = document.createElement('script')
      script.src = CALENDLY_SCRIPT_SRC
      script.async = true
      script.onload = () => {
        setIsLoading(false)
      }
      document.head.appendChild(script)
    } else {
      setIsLoading(false)
    }
  }, [])

  // Initialize Calendly widget when modal opens
  useEffect(() => {
    if (isOpen && !isLoading && window.Calendly) {
      const calendlyDiv = document.getElementById('calendly-inline-widget')
      if (calendlyDiv && calendlyDiv.children.length === 0) {
        window.Calendly.initInlineWidget({
          url: CALENDLY_URL,
          parentElement: calendlyDiv,
          prefill: {
            name: '',
            email: ''
          },
          utm: {
            utmSource: 'outstanding-keys-website',
            utmMedium: 'website',
            utmCampaign: 'piano-booking'
          }
        })
      }
    }
  }, [isOpen, isLoading])

  const handlePopupBooking = () => {
    if (window.Calendly) {
      window.Calendly.initPopupWidget({ url: CALENDLY_URL })
    } else {
      // Fallback to opening in new tab
      window.open(CALENDLY_URL, '_blank', 'width=800,height=600')
    }
  }

  const handleInlineBooking = () => {
    setIsOpen(true)
    setUsePopup(false)
  }

  // For mobile devices, prefer popup to avoid iframe issues
  useEffect(() => {
    const isMobile = window.innerWidth < 768
    setUsePopup(isMobile)
  }, [])

  if (usePopup) {
    return (
      <Button
        onClick={handlePopupBooking}
        className={className}
        variant={variant}
        size={size}
      >
        {children}
      </Button>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          onClick={handleInlineBooking}
          className={className}
          variant={variant}
          size={size}
        >
          {children}
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-4xl max-h-[90vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="text-2xl font-bold text-[#1a365d] flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            Schedule Your Piano Service
          </DialogTitle>
          <p className="text-gray-600 mt-2">
            Choose a convenient time for your piano service consultation. Our expert technicians will contact you to confirm details.
          </p>
        </DialogHeader>

        <div className="px-6 pb-6">
          {isLoading ? (
            <div className="h-96 flex items-center justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a365d]"></div>
              <span className="ml-3 text-gray-600">Loading calendar...</span>
            </div>
          ) : (
            <>
              <div
                id="calendly-inline-widget"
                className="h-96 w-full rounded-lg border border-gray-200"
                style={{ minHeight: '600px' }}
              ></div>

              <div className="mt-4 flex items-center justify-between border-t pt-4">
                <div className="text-sm text-gray-500">
                  Powered by Calendly • Secure booking system
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePopupBooking}
                  className="flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Open in New Window
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Alternative component for direct Calendly link (fallback)
export function CalendlyLink({
  children,
  className = "",
  variant = "default",
  size = "default"
}: CalendlyBookingProps) {
  const handleClick = () => {
    window.open(CALENDLY_URL, '_blank', 'width=800,height=600,scrollbars=yes,resizable=yes')
  }

  return (
    <Button
      onClick={handleClick}
      className={className}
      variant={variant}
      size={size}
    >
      {children}
    </Button>
  )
}

// Inline Calendly widget component for embedding in pages
export function CalendlyInline() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadCalendly = async () => {
      if (!window.Calendly) {
        const script = document.createElement('script')
        script.src = CALENDLY_SCRIPT_SRC
        script.async = true
        document.head.appendChild(script)

        script.onload = () => {
          if (window.Calendly) {
            const calendlyDiv = document.getElementById('calendly-inline-widget-page')
            if (calendlyDiv) {
              window.Calendly.initInlineWidget({
                url: CALENDLY_URL,
                parentElement: calendlyDiv
              })
            }
          }
          setIsLoading(false)
        }
      } else {
        const calendlyDiv = document.getElementById('calendly-inline-widget-page')
        if (calendlyDiv) {
          window.Calendly.initInlineWidget({
            url: CALENDLY_URL,
            parentElement: calendlyDiv
          })
        }
        setIsLoading(false)
      }
    }

    loadCalendly()
  }, [])

  if (isLoading) {
    return (
      <div className="h-96 flex items-center justify-center border border-gray-200 rounded-lg">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a365d]"></div>
        <span className="ml-3 text-gray-600">Loading calendar...</span>
      </div>
    )
  }

  return (
    <div
      id="calendly-inline-widget-page"
      className="w-full rounded-lg border border-gray-200"
      style={{ minHeight: '630px' }}
    ></div>
  )
}
