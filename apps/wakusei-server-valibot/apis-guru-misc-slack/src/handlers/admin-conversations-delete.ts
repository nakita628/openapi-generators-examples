import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response of admin.conversations.delete'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
