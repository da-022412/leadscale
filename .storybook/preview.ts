import type { Preview } from '@storybook/nextjs'

import '../src/app/(frontend)/globals.css'

const preview: Preview = {
  decorators: [
    (Story) => {
      if (typeof document !== 'undefined') {
        document.documentElement.setAttribute('data-theme', 'light')
        document.documentElement.style.setProperty('--font-geist-sans', 'Calibre')
        document.documentElement.style.setProperty(
          '--font-geist-mono',
          '"Test Founders Grotesk Mono"',
        )
      }

      return Story()
    },
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    layout: 'centered',
    nextjs: {
      appDirectory: true,
    },
  },
}

export default preview
