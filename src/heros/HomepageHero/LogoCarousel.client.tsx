'use client'

import type { Media as MediaType } from '@/payload-types'
import React from 'react'

import { Media } from '@/components/Media'
import { cn } from '@/utilities/ui'
import { Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

type LogoCarouselMode = 'desktop' | 'mobile'

type LogoItem = {
  alt?: string | null
  displayWidth: number
  id: string
  image: MediaType
}

type LogoCarouselProps = {
  logos: LogoItem[]
  maxVisible: number
  mode: LogoCarouselMode
}

const EDGE_FADE_GRADIENT =
  'bg-[linear-gradient(90deg,#000_0%,transparent_25%,transparent_75.5%,#000_100%)]'
const SWIPER_LINEAR_EASE = {
  ['--swiper-wrapper-transition-timing-function' as string]: 'linear',
} as React.CSSProperties

const duplicateLogos = (logos: LogoItem[], minSlides: number): LogoItem[] => {
  if (logos.length === 0) return []
  if (logos.length >= minSlides) return logos

  const duplicated: LogoItem[] = []

  while (duplicated.length < minSlides) {
    duplicated.push(...logos)
  }

  return duplicated.slice(0, minSlides)
}

export const LogoCarousel: React.FC<LogoCarouselProps> = ({ logos, maxVisible, mode }) => {
  const visibleLogos = logos.slice(0, maxVisible)

  if (visibleLogos.length === 0) return null

  const minSlides = mode === 'desktop' ? 10 : 9
  const loopedLogos = duplicateLogos(visibleLogos, minSlides)

  return (
    <div className="relative h-10 w-full overflow-hidden">
      <Swiper
        allowTouchMove={false}
        autoplay={{ delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
        className="h-10 w-full"
        loop={loopedLogos.length > 1}
        modules={[Autoplay]}
        slidesPerView="auto"
        spaceBetween={mode === 'desktop' ? 40 : 36}
        speed={4000}
        style={SWIPER_LINEAR_EASE}
      >
        {loopedLogos.map((logo, index) => (
          <SwiperSlide className="!h-10 !w-auto" key={`${logo.id}-${index}`}>
            <div className={cn('relative h-10 shrink-0')} style={{ width: `${logo.displayWidth}px` }}>
              <Media
                alt={logo.alt ?? `Client logo ${index + 1}`}
                fill
                imgClassName="object-contain"
                loading={mode === 'mobile' ? 'lazy' : 'eager'}
                resource={logo.image}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={cn('pointer-events-none absolute inset-0 z-10', EDGE_FADE_GRADIENT)} />
    </div>
  )
}
