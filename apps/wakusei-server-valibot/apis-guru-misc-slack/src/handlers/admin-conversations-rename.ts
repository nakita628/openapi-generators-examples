import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsRename = os
  .route({
    method: 'POST',
    path: '/admin.conversations.rename',
    tags: ['admin.conversations', 'admin'],
    description: 'Rename a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response of admin.conversations.rename'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
