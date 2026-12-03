import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getConversationsReplies = os
  .route({
    method: 'GET',
    path: '/conversations.replies',
    tags: ['conversations'],
    description: 'Retrieve a thread of messages posted to a conversation',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      'token?': type('string'),
      'channel?': type('string'),
      'ts?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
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
      'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(
    type({
      'has_more?': 'boolean',
      messages: 'unknown[]',
      ok: DefsOkTrueSchema,
      '+': 'reject',
    }).describe('Schema for successful response from conversations.replies method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
