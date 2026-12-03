import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postChatUpdate = os
  .route({
    method: 'POST',
    path: '/chat.update',
    tags: ['chat'],
    description: 'Updates a message.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({
        channel: z.string(),
        message: z.object({
          attachments: z.array(z.object({})).exactOptional(),
          blocks: z.object({}).exactOptional(),
          text: z.string(),
        }),
        ok: DefsOkTrueSchema,
        text: z.string(),
        ts: z.string(),
      })
      .meta({ description: 'Schema for successful response of chat.update method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
