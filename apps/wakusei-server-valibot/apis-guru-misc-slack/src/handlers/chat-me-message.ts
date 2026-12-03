import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        channel: v.optional(DefsChannelSchema),
        ok: DefsOkTrueSchema,
        ts: v.optional(DefsTsSchema),
      }),
      v.description('Schema for successful response from chat.meMessage method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
