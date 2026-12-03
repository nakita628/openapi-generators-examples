import { os } from '@orpc/server'
import { type } from 'arktype'
import { As2IncomingMessageEntitySchema } from '../components'

export const getAs2IncomingMessages = os
  .route({
    method: 'GET',
    path: '/as2_incoming_messages',
    tags: ['as2_incoming_messages'],
    summary: 'List As2 Incoming Messages',
    description: 'List As2 Incoming Messages',
    successDescription: 'A list of As2IncomingMessages objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
      'as2_partner_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(As2IncomingMessageEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
