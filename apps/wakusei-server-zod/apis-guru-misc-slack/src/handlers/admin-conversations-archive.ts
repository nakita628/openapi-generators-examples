import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsArchive = os
  .route({
    method: 'POST',
    path: '/admin.conversations.archive',
    tags: ['admin.conversations', 'admin'],
    description: 'Archive a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response of admin.conversations.archive' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
