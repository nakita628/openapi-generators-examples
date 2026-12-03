import { os } from '@orpc/server'
import * as z from 'zod'
import { MessageSchema } from '../components'

export const postSendMediaGroup = os
  .route({
    method: 'POST',
    path: '/sendMediaGroup',
    description:
      'Use this method to send a group of photos, videos, documents or audios as an album. Documents and audio files can be only grouped in an album with messages of the same type. On success, an array of [Messages](https://core.telegram.org/bots/api/#message) that were sent is returned.',
  })
  .output(z.object({ ok: z.boolean().default(true), result: z.array(MessageSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
