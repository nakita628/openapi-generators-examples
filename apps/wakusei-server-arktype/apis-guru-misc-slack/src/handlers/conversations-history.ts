import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema, ObjsMessageSchema } from '../components'

export const getConversationsHistory = os
  .route({
    method: 'GET',
    path: '/conversations.history',
    tags: ['conversations'],
    description: "Fetches a conversation's history of messages and events.",
    successDescription: "Typical success response containing a channel's messages",
  })
  .input(
    type({
      'token?': type('string'),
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
      channel_actions_count: 'number.integer',
      channel_actions_ts: 'unknown',
      has_more: 'boolean',
      messages: type(type(ObjsMessageSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ok: DefsOkTrueSchema,
      pin_count: 'number.integer',
      '+': 'reject',
    }).describe('Schema for successful response from conversations.history method'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
