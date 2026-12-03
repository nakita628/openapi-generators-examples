import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

export const postAdminConversationsCreate = os
  .route({
    method: 'POST',
    path: '/admin.conversations.create',
    tags: ['admin.conversations', 'admin'],
    description: 'Create a public or private channel-based conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ channel_id: DefsChannelIdSchema.exactOptional(), ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response of admin.conversations.create' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
