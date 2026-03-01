import type { Media as MediaType } from '@/payload-types'
import Link from 'next/link'
import React from 'react'

import { Media } from '@/components/Media'
import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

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
  id: string
  image: MediaType
}

const DEFAULT_CONTENT = {
  body: 'We build complete lead systems that deliver exclusive, ready-to-sign tort and injury leads-so you can scale fast without wasting money on broken funnels or overpriced agencies.',
  ctaHref: '/contact',
  ctaLabel: 'Book my Free Strategy Call',
  eyebrow: 'LAW FIRMS',
  headline: 'Do You Want More Signed Clients?',
}

const EDGE_FADE_GRADIENT =
  'bg-[linear-gradient(90deg,#000_0%,transparent_25%,transparent_75.5%,#000_100%)]'

const isMediaDoc = (value: MediaValue): value is MediaType => {
  return typeof value === 'object' && value !== null && 'id' in value
}

const normalizeLogos = (logos: HomepageHeroProps['logos']): NormalizedLogo[] => {
  if (!Array.isArray(logos)) return []

  return logos.reduce<NormalizedLogo[]>((acc, logo, index) => {
    if (!logo || !isMediaDoc(logo.image)) return acc

    acc.push({
      alt: logo.alt ?? logo.image.alt,
      id: logo.id ?? `${logo.image.id}-${index}`,
      image: logo.image,
    })

    return acc
  }, [])
}

const HeroLogos: React.FC<{
  gapClassName: string
  logos: NormalizedLogo[]
  maxVisible: number
  mode: 'desktop' | 'mobile'
}> = ({ gapClassName, logos, maxVisible, mode }) => {
  const visibleLogos = logos.slice(0, maxVisible)

  if (visibleLogos.length === 0) return null

  return (
    <div className="relative h-10 w-full overflow-hidden">
      <div
        className={cn('flex h-10 items-center', gapClassName, {
          'justify-center': mode === 'desktop',
          'w-max px-2': mode === 'mobile',
        })}
      >
        {visibleLogos.map((logo, index) => (
          <div
            className={cn('relative h-10 shrink-0', {
              'w-[148px]': mode === 'desktop',
              'w-20': mode === 'mobile',
            })}
            key={logo.id}
          >
            <Media
              alt={logo.alt ?? `Client logo ${index + 1}`}
              fill
              loading={mode === 'mobile' ? 'lazy' : 'eager'}
              resource={logo.image}
              imgClassName="object-contain"
            />
          </div>
        ))}
      </div>
      <div className={cn('pointer-events-none absolute inset-0', EDGE_FADE_GRADIENT)} />
    </div>
  )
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
    <section className={cn('relative w-full min-h-svh overflow-hidden bg-black text-white', className)}>
      <div className="hidden lg:block">
        <div className="relative mx-auto h-[900px] w-full max-w-[1200px]">
          <div className="absolute inset-x-0 top-[17px] h-[832px] overflow-hidden">
            {backgroundImageDoc && (
              <Media fill priority resource={backgroundImageDoc} imgClassName="object-cover object-center" />
            )}
            <div className={cn('pointer-events-none absolute inset-0', EDGE_FADE_GRADIENT)} />
          </div>

          <div className="absolute top-1/2 left-1/2 z-10 w-full max-w-[800px] -translate-x-1/2 -translate-y-1/2 px-6 text-center">
            <div className="mx-auto flex max-w-[800px] flex-col items-center gap-6">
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

          <div className="absolute inset-x-0 top-[849px] z-10 flex justify-center">
            <div className="w-full max-w-[1040px] px-8">
              <HeroLogos
                gapClassName="gap-[40px]"
                logos={normalizedLogos}
                maxVisible={5}
                mode="desktop"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-5 px-6 pt-5 pb-8 lg:hidden">
        <div className="flex flex-col gap-[10px]">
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

        <HeroLogos gapClassName="gap-9" logos={normalizedLogos} maxVisible={3} mode="mobile" />
      </div>
    </section>
  )
}
