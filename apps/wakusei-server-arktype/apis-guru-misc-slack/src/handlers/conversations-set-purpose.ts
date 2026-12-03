import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsSetPurpose = os
  .route({
    method: 'POST',
    path: '/conversations.setPurpose',
    tags: ['conversations'],
    description: 'Sets the purpose for a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.setPurpose method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
