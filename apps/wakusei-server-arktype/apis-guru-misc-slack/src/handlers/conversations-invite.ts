import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.invite method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
