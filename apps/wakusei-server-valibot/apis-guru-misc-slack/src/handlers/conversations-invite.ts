import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsInvite = os
  .route({
    method: 'POST',
    path: '/conversations.invite',
    tags: ['conversations'],
    description: 'Invites users to a channel.',
    successDescription: 'Typical success response when an invitation is extended',
  })
  .output(
    v.pipe(
      v.strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema }),
      v.description('Schema for successful response from conversations.invite method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
