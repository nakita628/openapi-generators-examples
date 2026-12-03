import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsDelete = os
  .route({
    method: 'POST',
    path: '/admin.conversations.delete',
    tags: ['admin.conversations', 'admin'],
    description: 'Delete a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response of admin.conversations.delete' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
