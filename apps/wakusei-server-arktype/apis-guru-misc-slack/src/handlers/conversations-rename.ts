import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsRename = os
  .route({
    method: 'POST',
    path: '/conversations.rename',
    tags: ['conversations'],
    description: 'Renames a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.rename method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
