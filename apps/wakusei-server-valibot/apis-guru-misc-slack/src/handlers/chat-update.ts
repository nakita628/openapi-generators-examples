import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({
        channel: v.string(),
        message: v.object({
          attachments: v.optional(v.array(v.object({}))),
          blocks: v.optional(v.object({})),
          text: v.string(),
        }),
        ok: DefsOkTrueSchema,
        text: v.string(),
        ts: v.string(),
      }),
      v.description('Schema for successful response of chat.update method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
