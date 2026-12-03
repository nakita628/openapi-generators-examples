import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getConversationsMembers = os
  .route({
    method: 'GET',
    path: '/conversations.members',
    tags: ['conversations'],
    description: 'Retrieve members of a conversation.',
    successDescription: 'Typical paginated success response',
  })
  .input(
    type({
      'token?': type('string'),
      'channel?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      members: type(type(DefsUserIdSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
      '+': 'reject',
    }).describe('Schema for successful response conversations.members method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
