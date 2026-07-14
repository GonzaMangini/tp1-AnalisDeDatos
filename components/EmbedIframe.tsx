'use client'

import { useCallback, useRef } from 'react'

interface EmbedIframeProps {
  src: string
  title: string
  height?: number
  className?: string
}

function toEmbeddedSheetUrl(url: string) {
  const embedded = new URL(url)
  embedded.searchParams.set('rm', 'embedded')
  return embedded.toString()
}

export function EmbedIframe({ src, title, height = 650, className }: EmbedIframeProps) {
  const savedScrollY = useRef(0)

  const preserveScroll = useCallback(() => {
    const targetY = savedScrollY.current

    const restore = () => {
      if (Math.abs(window.scrollY - targetY) > 2) {
        window.scrollTo(0, targetY)
      }
    }

    restore()
    requestAnimationFrame(restore)
    window.setTimeout(restore, 0)
    window.setTimeout(restore, 50)
    window.setTimeout(restore, 150)
  }, [])

  const handleInteractionStart = useCallback(() => {
    savedScrollY.current = window.scrollY

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }
  }, [])

  const handleFocus = useCallback(() => {
    preserveScroll()
  }, [preserveScroll])

  return (
    <iframe
      src={toEmbeddedSheetUrl(src)}
      title={title}
      width="100%"
      height={height}
      frameBorder="0"
      allowFullScreen
      className={className}
      onPointerDown={handleInteractionStart}
      onMouseDown={handleInteractionStart}
      onFocus={handleFocus}
    />
  )
}
