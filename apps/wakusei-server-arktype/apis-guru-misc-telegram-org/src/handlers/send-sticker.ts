import { os } from '@orpc/server'
import { type } from 'arktype'
import { MessageSchema } from '../components'

export const postSendSticker = os
  .route({
    method: 'POST',
    path: '/sendSticker',
    description:
      'Use this method to send static .WEBP or [animated](https://telegram.org/blog/animated-stickers) .TGS stickers. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .output(type({ ok: 'boolean', result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
