import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsChannelSchema, DefsOkTrueSchema } from '../components'

export const getChatGetPermalink = os
  .route({
    method: 'GET',
    path: '/chat.getPermalink',
    tags: ['chat'],
    description: 'Retrieve a permalink URL for a specific extant message',
    successDescription: 'Standard success response',
  })
  .input(z.object({ token: z.string(), channel: z.string(), message_ts: z.string() }))
  .output(
    z
      .strictObject({ channel: DefsChannelSchema, ok: DefsOkTrueSchema, permalink: z.url() })
      .meta({ description: 'Schema for successful response chat.getPermalink' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
