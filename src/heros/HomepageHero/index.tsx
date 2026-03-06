import type { Media as MediaType } from '@/payload-types'
import Link from 'next/link'
import React from 'react'

import { Media } from '@/components/Media'
import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'
import { LogoCarousel } from './LogoCarousel.client'

type MediaValue = MediaType | number | string | null | undefined

type LogoItem = {
  alt?: string | null
  id?: string | null
  image?: MediaValue
}

export type HomepageHeroProps = {
  backgroundImage?: MediaValue
  body?: string | null
  className?: string
  ctaHref?: string | null
  ctaLabel?: string | null
  eyebrow?: string | null
  headline?: string | null
  logos?: LogoItem[] | null
}

type NormalizedLogo = {
  alt?: string | null
  displayWidth: number
  id: string
  image: MediaType
}

const DEFAULT_CONTENT = {
  body: 'We build complete lead systems that deliver exclusive, ready-to-sign tort and injury leads—so you can scale fast without wasting money on broken funnels or overpriced agencies.',
  ctaHref: '/contact',
  ctaLabel: 'Book my Free Strategy Call',
  eyebrow: 'LAW FIRMS',
  headline: 'Do You Want More Signed Clients?',
}

const IMAGE_FADE_GRADIENT =
  'bg-[linear-gradient(to_bottom,#000_0%,transparent_25%,transparent_75.5%,#000_100%)]'

const isMediaDoc = (value: MediaValue): value is MediaType => {
  return typeof value === 'object' && value !== null && 'id' in value
}

const normalizeLogos = (logos: HomepageHeroProps['logos']): NormalizedLogo[] => {
  if (!Array.isArray(logos)) return []

  return logos.reduce<NormalizedLogo[]>((acc, logo, index) => {
    if (!logo || !isMediaDoc(logo.image)) return acc

    const imageHeight = logo.image.height || 40
    const imageWidth = logo.image.width || 160
    const displayWidth = Math.max(Math.round((imageWidth / imageHeight) * 40), 40)

    acc.push({
      alt: logo.alt ?? logo.image.alt,
      displayWidth,
      id: logo.id ?? `${logo.image.id}-${index}`,
      image: logo.image,
    })

    return acc
  }, [])
}

export const HomepageHero: React.FC<HomepageHeroProps> = ({
  backgroundImage,
  body,
  className,
  ctaHref,
  ctaLabel,
  eyebrow,
  headline,
  logos,
}) => {
  const backgroundImageDoc = isMediaDoc(backgroundImage) ? backgroundImage : null
  const normalizedLogos = normalizeLogos(logos)

  const eyebrowText = eyebrow?.trim() || DEFAULT_CONTENT.eyebrow
  const headlineText = headline?.trim() || DEFAULT_CONTENT.headline
  const bodyText = body?.trim() || DEFAULT_CONTENT.body
  const ctaLabelText = ctaLabel?.trim() || DEFAULT_CONTENT.ctaLabel
  const ctaHrefValue = ctaHref?.trim() || DEFAULT_CONTENT.ctaHref

  return (
    <section className={cn('relative w-full overflow-hidden bg-black font-sans text-white', className)}>
      <div className="relative hidden min-h-svh flex-col lg:flex">
        <div className="absolute inset-x-0 top-[17px] h-[calc(100%-40px)] overflow-hidden">
          {backgroundImageDoc && (
            <Media fill priority resource={backgroundImageDoc} imgClassName="object-cover object-center" />
          )}
          <div className={cn('pointer-events-none absolute inset-0', IMAGE_FADE_GRADIENT)} />
        </div>

        <div className="relative z-10 flex flex-1 items-center justify-center p-[24px]">
          <div className="mx-auto flex w-full max-w-[800px] flex-col items-center gap-6 text-center">
            <p className="font-mono text-base leading-normal uppercase tracking-[0.22em]">
              {eyebrowText}
            </p>
            <h1 className="font-sans text-[100px] leading-[100px] font-bold">{headlineText}</h1>
            <p className="max-w-[500px] text-base leading-6">{bodyText}</p>
            <Button
              asChild
              className="h-auto rounded-none bg-[#e54b42] px-10 py-6 text-base font-semibold uppercase tracking-[0.03em] text-white hover:bg-[#d9433a]"
              size="clear"
              variant="default"
            >
              <Link href={ctaHrefValue}>{ctaLabelText}</Link>
            </Button>
          </div>
        </div>

        <div className="relative z-10 flex w-full justify-center pb-[11px]">
          <div className="w-full max-w-[1040px] px-8">
            <LogoCarousel logos={normalizedLogos} maxVisible={5} mode="desktop" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 px-6 pt-5 lg:hidden">
        <div className="flex flex-col gap-[10px] text-center">
          <p className="font-mono text-[14px] leading-normal uppercase tracking-[0.2em]">
            {eyebrowText}
          </p>
          <h1 className="font-sans text-[42px] leading-[48px] font-bold">{headlineText}</h1>
          <p className="text-base leading-6">{bodyText}</p>
        </div>

        <Button
          asChild
          className="h-auto w-full rounded-none bg-[#e54b42] p-6 text-base font-semibold uppercase tracking-[0.03em] text-white hover:bg-[#d9433a]"
          size="clear"
          variant="default"
        >
          <Link href={ctaHrefValue}>{ctaLabelText}</Link>
        </Button>

        <LogoCarousel logos={normalizedLogos} maxVisible={3} mode="mobile" />
      </div>
    </section>
  )
}
