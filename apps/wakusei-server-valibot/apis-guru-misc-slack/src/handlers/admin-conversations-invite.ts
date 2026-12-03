import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsInvite = os
  .route({
    method: 'POST',
    path: '/admin.conversations.invite',
    tags: ['admin.conversations', 'admin'],
    description: 'Invite a user to a public or private channel.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response of admin.conversations.invite'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
