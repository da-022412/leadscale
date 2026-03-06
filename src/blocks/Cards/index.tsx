import Link from 'next/link'
import React from 'react'
import type { DefaultTypedEditorState } from '@payloadcms/richtext-lexical'

import RichText from '@/components/RichText'
import { Button } from '@/components/ui/button'
import { cn } from '@/utilities/ui'

type CardItem = {
  body?: DefaultTypedEditorState | null
  id?: string | null
  title?: string | null
}

export type CardsProps = {
  cards?: CardItem[] | null
  className?: string
  ctaHref?: string | null
  ctaLabel?: string | null
  headline?: string | null
  subtext?: string | null
}

export const Cards: React.FC<CardsProps> = ({
  cards,
  className,
  ctaHref,
  ctaLabel,
  headline,
  subtext,
}) => {
  const headlineText = headline?.trim() || ''
  const subtextText = subtext?.trim() || ''
  const ctaLabelText = ctaLabel?.trim() || ''
  const ctaHrefValue = ctaHref?.trim() || ''
  const hasCTA = Boolean(ctaLabelText && ctaHrefValue)

  const normalizedCards = Array.isArray(cards)
    ? cards
        .filter((card) => card?.title?.trim() || card?.body)
        .map((card, index) => ({
          body: card?.body || null,
          id: card?.id || `card-${index}`,
          title: card?.title?.trim() || '',
        }))
    : []

  if (!headlineText || normalizedCards.length === 0) return null

  return (
    <section className={cn('w-full bg-black px-6 py-10 text-white', className)}>
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-7 lg:gap-10">
        <div className="flex w-full max-w-[500px] flex-col gap-3 text-center lg:gap-5">
          <h2 className="font-sans text-[28px] leading-[36px] font-bold lg:text-[42px] lg:leading-[48px]">
            {headlineText}
          </h2>
          {subtextText && <p className="text-base leading-6">{subtextText}</p>}
        </div>

        <div className="grid w-full grid-cols-1 gap-7 lg:grid-cols-[repeat(3,minmax(0,1fr))] lg:items-stretch lg:gap-x-10 lg:gap-y-7">
          {normalizedCards.map((card) => (
            <article
              className="flex h-auto flex-col gap-5 bg-[var(--secondary)] p-5 lg:h-[348px]"
              key={card.id}
            >
              <h3 className="font-sans text-[20px] leading-[24px] font-semibold lg:text-[32px] lg:leading-[36px]">
                {card.title}
              </h3>

              {card.body && (
                <RichText
                  className="[&_p]:m-0 [&_p]:text-base [&_p]:leading-6 [&_strong]:font-bold"
                  data={card.body}
                  enableGutter={false}
                  enableProse={false}
                />
              )}
            </article>
          ))}
        </div>

        {hasCTA && (
          <Button
            asChild
            className="h-[58px] w-full rounded-none bg-[var(--primary)] p-6 text-base font-semibold uppercase tracking-[0.03em] text-white hover:bg-[var(--primary)]/90 lg:h-auto lg:w-auto lg:px-10 lg:py-6"
            size="clear"
            variant="default"
          >
            <Link href={ctaHrefValue}>{ctaLabelText}</Link>
          </Button>
        )}
      </div>
    </section>
  )
}
