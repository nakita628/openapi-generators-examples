import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const postAdminConversationsDisconnectShared = os
  .route({
    method: 'POST',
    path: '/admin.conversations.disconnectShared',
    tags: ['admin.conversations', 'admin'],
    description: 'Disconnect a connected channel from one or more workspaces.',
    successDescription: 'Typical success response',
  })
  .output(
    v.pipe(
      v.strictObject({ ok: DefsOkTrueSchema }),
      v.description('Schema for successful response of admin.conversations.disconnectShared'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
