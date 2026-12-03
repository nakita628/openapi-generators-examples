import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

export const postSendVideoNote = os
  .route({
    method: 'POST',
    path: '/sendVideoNote',
    description:
      'As of [v.4.0](https://telegram.org/blog/video-messages-and-telescope), Telegram clients support rounded square mp4 videos of up to 1 minute long. Use this method to send video messages. On success, the sent [Message](https://core.telegram.org/bots/api/#message) is returned.',
  })
  .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
