import React from 'react'

import { Media } from '@/components/Media'
import type { Media as MediaType } from '@/payload-types'
import { cn } from '@/utilities/ui'

type MediaValue = MediaType | number | string | null | undefined

type StatItem = {
  id?: string | null
  label?: string | null
  value?: string | null
}

export type StatsProps = {
  backgroundImage?: MediaValue
  className?: string
  headline?: string | null
  stats?: StatItem[] | null
  subtext?: string | null
}

const DEFAULT_CONTENT = {
  headline: 'Innovative Systems. Proven Results.',
  subtext:
    'Trusted by fast-growing law firms across the country, LeadScale delivers signed clients—not just leads.',
}

const DEFAULT_STATS: StatItem[] = [
  {
    value: '5K+',
    label: 'Signed Retainers Generated',
  },
  {
    value: '72 Hours',
    label: 'Average time to first lead',
  },
  {
    value: '62%',
    label: 'Client retention Rate',
  },
  {
    value: '40+',
    label: 'Law Firms Scaled',
  },
]

const isMediaDoc = (value: MediaValue): value is MediaType => {
  return typeof value === 'object' && value !== null && 'id' in value
}

const normalizeStats = (stats: StatsProps['stats']): Array<{ id: string; label: string; value: string }> => {
  const source = Array.isArray(stats) && stats.length > 0 ? stats : DEFAULT_STATS

  return source.reduce<Array<{ id: string; label: string; value: string }>>((acc, item, index) => {
    const valueText = item?.value?.trim() || ''
    const labelText = item?.label?.trim() || ''

    if (!valueText || !labelText) return acc

    acc.push({
      id: item?.id || `stat-${index}`,
      label: labelText,
      value: valueText,
    })

    return acc
  }, [])
}

const getDesktopGridColumnCount = (count: number): number => {
  if (count <= 1) return 1
  if (count === 2) return 2
  if (count === 3) return 3
  if (count === 4) return 4
  return 3
}

const getDesktopGridColumns = (count: number): string => {
  const columnCount = getDesktopGridColumnCount(count)
  if (columnCount === 1) return 'lg:grid-cols-1'
  if (columnCount === 2) return 'lg:grid-cols-2'
  if (columnCount === 3) return 'lg:grid-cols-3'
  return 'lg:grid-cols-4'
}

export const Stats: React.FC<StatsProps> = ({ backgroundImage, className, headline, stats, subtext }) => {
  const backgroundImageDoc = isMediaDoc(backgroundImage) ? backgroundImage : null
  const hasBackgroundImage = Boolean(backgroundImageDoc)

  const headlineText = headline?.trim() || DEFAULT_CONTENT.headline
  const subtextText = subtext?.trim() || DEFAULT_CONTENT.subtext
  const normalizedStats = normalizeStats(stats)

  if (normalizedStats.length === 0) return null

  const desktopGridColumns = getDesktopGridColumns(normalizedStats.length)
  const desktopRowCount = Math.ceil(
    normalizedStats.length / getDesktopGridColumnCount(normalizedStats.length),
  )
  const panelMinHeight = 300 + Math.max(0, desktopRowCount - 1) * 100
  const wrapperMinHeight = panelMinHeight + 100

  return (
    <section className={cn('w-full bg-[#323337] px-6 py-[60px] text-white lg:py-0', className)}>
      <div className="flex w-full flex-col gap-7 lg:gap-2.5">
        <div className="flex flex-col gap-7 lg:hidden">
          <div className="flex flex-col gap-5 text-center">
            <h2 className="font-sans text-[28px] leading-[36px] font-bold">{headlineText}</h2>
            {subtextText && <p className="text-base leading-6">{subtextText}</p>}
          </div>

          <div className="flex flex-col items-center gap-5">
            {normalizedStats.map((item) => (
              <div className="flex w-full flex-col items-center gap-3 text-center" key={item.id}>
                <p className="w-full font-sans text-[56px] leading-[64px] font-bold text-[#e54b42]">
                  {item.value}
                </p>
                <p className="w-full font-mono text-[14px] leading-[18px] uppercase tracking-[0.16em]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="relative hidden lg:block lg:min-h-[var(--stats-wrapper-min-height)]"
          style={
            {
              '--stats-panel-min-height': `${panelMinHeight}px`,
              '--stats-wrapper-min-height': `${wrapperMinHeight}px`,
            } as React.CSSProperties
          }
        >
          {hasBackgroundImage && (
            <div className="absolute inset-x-0 top-1 h-[384px] overflow-hidden">
              <Media
                fill
                priority
                resource={backgroundImageDoc}
                imgClassName="object-cover object-center"
                size="100vw"
              />
            </div>
          )}

          {hasBackgroundImage && (
            <>
              <div className="pointer-events-none absolute inset-0 bg-black/50" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0)_16%,rgba(0,0,0,0)_84%,rgba(0,0,0,0.95)_100%)]" />
            </>
          )}

          <div
            className={cn(
              'absolute flex min-h-[var(--stats-panel-min-height)] flex-col items-center justify-center gap-5 bg-[#323337] px-5 py-10 text-center',
              hasBackgroundImage
                ? 'left-[41.40625%] top-0 bottom-[100px] w-[51.909722%]'
                : 'inset-x-0 top-0 bottom-0',
            )}
          >
            <h2 className="max-w-[300px] font-sans text-[32px] leading-[36px] font-bold">{headlineText}</h2>

            {subtextText && <p className="max-w-[350px] text-base leading-6">{subtextText}</p>}

            <div className={cn('grid w-full gap-5', desktopGridColumns)}>
              {normalizedStats.map((item) => (
                <div className="flex flex-col items-center gap-2 text-center" key={item.id}>
                  <p className="w-full font-sans text-[32px] leading-[40px] font-bold text-[#e54b42]">
                    {item.value}
                  </p>
                  <p className="w-full font-mono text-[12px] leading-4 uppercase tracking-[0.16em]">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
