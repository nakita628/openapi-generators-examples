import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsChannelSchema, DefsOkTrueSchema } from '../components'

export const getChatGetPermalink = os
  .route({
    method: 'GET',
    path: '/chat.getPermalink',
    tags: ['chat'],
    description: 'Retrieve a permalink URL for a specific extant message',
    successDescription: 'Standard success response',
  })
  .input(type({ token: type('string'), channel: type('string'), message_ts: type('string') }))
  .output(
    type({
      channel: DefsChannelSchema,
      ok: DefsOkTrueSchema,
      permalink: 'string.url',
      '+': 'reject',
    }).describe('Schema for successful response chat.getPermalink'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
