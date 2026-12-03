import { os } from '@orpc/server'
import { BrowserBotResponseSchema } from '../components'

export const postBrowserBot = os
  .route({
    method: 'POST',
    path: '/browser-bot',
    tags: ['WWW'],
    summary: 'Browser Bot',
    description:
      'Browser bot can extract content, interact with keyboard and mouse events, and execute JavaScript on a website',
  })
  .output(BrowserBotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
