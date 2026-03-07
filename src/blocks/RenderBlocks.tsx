import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { Cards } from '@/blocks/Cards'
import { FormBlock } from '@/blocks/Form/Component'
import { Stats } from '@/blocks/Stats'
import { HomepageHero } from '@/heros/HomepageHero'

const blockComponents = {
  cards: Cards,
  formBlock: FormBlock,
  stats: Stats,
  'homepage-hero': HomepageHero,
}

const blockSpacingClasses: Record<string, string> = {
  cards: 'my-0',
  stats: 'my-0',
  'homepage-hero': 'my-0',
}

export const RenderBlocks: React.FC<{
  blocks: Page['layout'][0][]
}> = (props) => {
  const { blocks } = props

  const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0

  if (hasBlocks) {
    return (
      <Fragment>
        {blocks.map((block, index) => {
          const { blockType } = block

          if (blockType && blockType in blockComponents) {
            const Block = blockComponents[blockType]
            const wrapperClassName = blockSpacingClasses[blockType] || 'my-16'

            if (Block) {
              return (
                <div className={wrapperClassName} key={index}>
                  {/* @ts-expect-error there may be some mismatch between the expected types here */}
                  <Block {...block} disableInnerContainer />
                </div>
              )
            }
          }
          return null
        })}
      </Fragment>
    )
  }

  return null
}
