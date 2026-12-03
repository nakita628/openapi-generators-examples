import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsSetTopic = os
  .route({
    method: 'POST',
    path: '/conversations.setTopic',
    tags: ['conversations'],
    description: 'Sets the topic for a conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    type({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema, '+': 'reject' }).describe(
      'Schema for successful response from conversations.setTopic method',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
