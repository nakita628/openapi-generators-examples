import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsChannelIdSchema, DefsOkTrueSchema } from '../components'

export const getChatScheduledMessagesList = os
  .route({
    method: 'GET',
    path: '/chat.scheduledMessages.list',
    tags: ['chat.scheduledMessages', 'chat'],
    description: 'Returns a list of scheduled messages.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'channel?': type('string'),
      'latest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'oldest?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      ok: DefsOkTrueSchema,
      response_metadata: type({ next_cursor: 'string', '+': 'reject' }),
      scheduled_messages: type(
        type({
          channel_id: DefsChannelIdSchema,
          date_created: 'number.integer',
          id: type('string').and(/^[Q][A-Z0-9]{8,}$/),
          post_at: 'number.integer',
          'text?': 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }).describe('Schema for successful response from chat.scheduledMessages.list method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
