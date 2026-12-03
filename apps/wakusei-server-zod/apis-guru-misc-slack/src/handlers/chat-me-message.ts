import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsChannelSchema, DefsOkTrueSchema, DefsTsSchema } from '../components'

export const postChatMeMessage = os
  .route({
    method: 'POST',
    path: '/chat.meMessage',
    tags: ['chat'],
    description: 'Share a me message into a channel.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({
        channel: DefsChannelSchema.exactOptional(),
        ok: DefsOkTrueSchema,
        ts: DefsTsSchema.exactOptional(),
      })
      .meta({ description: 'Schema for successful response from chat.meMessage method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
