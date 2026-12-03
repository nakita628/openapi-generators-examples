import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsJoin = os
  .route({
    method: 'POST',
    path: '/conversations.join',
    tags: ['conversations'],
    description: 'Joins an existing conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    type({
      channel: ObjsConversationSchema,
      ok: DefsOkTrueSchema,
      'response_metadata?': type({
        'warnings?': type('string[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
      'warning?': 'string',
      '+': 'reject',
    }).describe('Schema for successful response from conversations.join method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
