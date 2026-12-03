import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsChannelSchema, DefsOkTrueSchema } from '../components'

export const getChatGetPermalink = os
  .route({
    method: 'GET',
    path: '/chat.getPermalink',
    tags: ['chat'],
    description: 'Retrieve a permalink URL for a specific extant message',
    successDescription: 'Standard success response',
  })
  .input(v.object({ token: v.string(), channel: v.string(), message_ts: v.string() }))
  .output(
    v.pipe(
      v.strictObject({
        channel: DefsChannelSchema,
        ok: DefsOkTrueSchema,
        permalink: v.pipe(v.string(), v.url()),
      }),
      v.description('Schema for successful response chat.getPermalink'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
