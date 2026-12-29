'use client'

import * as React from 'react'
import { useEffect, useRef } from 'react'
import { useTheme } from 'next-themes'

interface FuzzyTextProps {
  children: React.ReactNode
  fontSize?: number | string
  fontWeight?: string | number
  fontFamily?: string
  color?: string
  enableHover?: boolean
  baseIntensity?: number
  hoverIntensity?: number
  className?: string
}

const FuzzyText = React.forwardRef<HTMLCanvasElement, FuzzyTextProps>(
  (
    {
      children,
      fontSize = 'clamp(2rem, 8vw, 8rem)',
      fontWeight = 900,
      fontFamily = 'inherit',
      color,
      enableHover = true,
      baseIntensity = 0.18,
      hoverIntensity = 0.5,
      className,
    },
    ref
  ) => {
    const innerRef = useRef<
      HTMLCanvasElement & { cleanupFuzzyText?: () => void }
    >(null)
    const canvasRef = (ref as React.RefObject<HTMLCanvasElement>) || innerRef
    const { resolvedTheme } = useTheme()
    const textColorRef = useRef<string>('')

    const getComputedColor = () => {
      if (color) return color
      if (resolvedTheme === 'dark') return 'white'
      if (resolvedTheme === 'light') return 'black'

      const tempEl = document.createElement('div')
      tempEl.style.color = 'var(--foreground)'
      document.body.appendChild(tempEl)
      const computedColor = window.getComputedStyle(tempEl).color
      document.body.removeChild(tempEl)
      return computedColor
    }

    useEffect(() => {
      let animationFrameId: number
      let isCancelled = false
      const canvas = canvasRef.current
      if (!canvas) return

      const listeners: Array<
        [
          string,
          EventListenerOrEventListenerObject,
          (boolean | AddEventListenerOptions)?,
        ]
      > = []

      const init = async () => {
        if (document.fonts?.ready) {
          await document.fonts.ready
        }
        if (isCancelled) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        const computedFontFamily =
          fontFamily === 'inherit'
            ? window.getComputedStyle(canvas).fontFamily || 'sans-serif'
            : fontFamily

        const fontSizeStr =
          typeof fontSize === 'number' ? `${fontSize}px` : fontSize
        let numericFontSize: number
        if (typeof fontSize === 'number') {
          numericFontSize = fontSize
        } else {
          const temp = document.createElement('span')
          temp.style.fontSize = fontSize
          document.body.appendChild(temp)
          const computedSize = window.getComputedStyle(temp).fontSize
          numericFontSize = parseFloat(computedSize)
          document.body.removeChild(temp)
        }

        const text = React.Children.toArray(children).join('')
        const offscreen = document.createElement('canvas')
        const offCtx = offscreen.getContext('2d')
        if (!offCtx) return

        offCtx.font = `${fontWeight} ${fontSizeStr} ${computedFontFamily}`
        offCtx.textBaseline = 'alphabetic'
        const metrics = offCtx.measureText(text)

        const actualLeft = metrics.actualBoundingBoxLeft ?? 0
        const actualRight = metrics.actualBoundingBoxRight ?? metrics.width
        const actualAscent = metrics.actualBoundingBoxAscent ?? numericFontSize
        const actualDescent =
          metrics.actualBoundingBoxDescent ?? numericFontSize * 0.2

        const textBoundingWidth = Math.ceil(actualLeft + actualRight)
        const tightHeight = Math.ceil(actualAscent + actualDescent)

        const extraWidthBuffer = 10
        const offscreenWidth = textBoundingWidth + extraWidthBuffer

        offscreen.width = offscreenWidth
        offscreen.height = tightHeight

        const xOffset = extraWidthBuffer / 2
        offCtx.font = `${fontWeight} ${fontSizeStr} ${computedFontFamily}`
        offCtx.textBaseline = 'alphabetic'

        textColorRef.current = getComputedColor()
        offCtx.fillStyle = textColorRef.current
        offCtx.fillText(text, xOffset - actualLeft, actualAscent)

        const horizontalMargin = 50
        const verticalMargin = 0
        canvas.width = offscreenWidth + horizontalMargin * 2
        canvas.height = tightHeight + verticalMargin * 2
        ctx.translate(horizontalMargin, verticalMargin)

        const interactiveLeft = horizontalMargin + xOffset
        const interactiveTop = verticalMargin
        const interactiveRight = interactiveLeft + textBoundingWidth
        const interactiveBottom = interactiveTop + tightHeight

        let isHovering = false
        const fuzzRange = 30

        const run = () => {
          if (isCancelled) return
          ctx.clearRect(
            -fuzzRange,
            -fuzzRange,
            offscreenWidth + 2 * fuzzRange,
            tightHeight + 2 * fuzzRange
          )
          const intensity = isHovering ? hoverIntensity : baseIntensity
          for (let j = 0; j < tightHeight; j++) {
            const dx = Math.floor(intensity * (Math.random() - 0.5) * fuzzRange)
            ctx.drawImage(
              offscreen,
              0,
              j,
              offscreenWidth,
              1,
              dx,
              j,
              offscreenWidth,
              1
            )
          }
          if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
            animationFrameId = window.requestAnimationFrame(run)
        }

        run()

        const isInsideTextArea = (x: number, y: number) =>
          x >= interactiveLeft &&
          x <= interactiveRight &&
          y >= interactiveTop &&
          y <= interactiveBottom

        const handleMouseMove = (e: Event) => {
          if (!enableHover) return
          const evt = e as MouseEvent
          const rect = canvas.getBoundingClientRect()
          const x = evt.clientX - rect.left
          const y = evt.clientY - rect.top
          isHovering = isInsideTextArea(x, y)
        }

        const handleMouseLeave = (_e: Event) => {
          isHovering = false
        }

        const handleTouchMove = (e: Event) => {
          if (!enableHover) return
          const evt = e as TouchEvent
          evt.preventDefault()
          const rect = canvas.getBoundingClientRect()
          const touch = evt.touches[0]
          const x = touch.clientX - rect.left
          const y = touch.clientY - rect.top
          isHovering = isInsideTextArea(x, y)
        }

        const handleTouchEnd = (_e: Event) => {
          isHovering = false
        }

        if (enableHover) {
          canvas.addEventListener('mousemove', handleMouseMove as EventListener)
          listeners.push(['mousemove', handleMouseMove as EventListener])
          canvas.addEventListener(
            'mouseleave',
            handleMouseLeave as EventListener
          )
          listeners.push(['mouseleave', handleMouseLeave as EventListener])
          canvas.addEventListener(
            'touchmove',
            handleTouchMove as EventListener,
            { passive: false }
          )
          listeners.push([
            'touchmove',
            handleTouchMove as EventListener,
            { passive: false },
          ])
          canvas.addEventListener('touchend', handleTouchEnd as EventListener)
          listeners.push(['touchend', handleTouchEnd as EventListener])
        }
      }

      init()

      return () => {
        isCancelled = true
        window.cancelAnimationFrame(animationFrameId)
        // Remove all listeners
        if (canvas) {
          listeners.forEach(([type, fn, opts]) => {
            canvas.removeEventListener(type, fn, opts)
          })
        }
      }
    }, [
      children,
      fontSize,
      fontWeight,
      fontFamily,
      color,
      enableHover,
      baseIntensity,
      hoverIntensity,
      resolvedTheme,
      className,
      canvasRef,
      getComputedColor,
    ])

    return <canvas ref={canvasRef} className={className} />
  }
)

FuzzyText.displayName = 'FuzzyText'
export { FuzzyText }
