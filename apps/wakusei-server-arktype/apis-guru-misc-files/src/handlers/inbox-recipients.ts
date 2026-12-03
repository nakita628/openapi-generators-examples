import { os } from '@orpc/server'
import { type } from 'arktype'
import { InboxRecipientEntitySchema } from '../components'

export const getInboxRecipients = os
  .route({
    method: 'GET',
    path: '/inbox_recipients',
    tags: ['inbox_recipients'],
    summary: 'List Inbox Recipients',
    description: 'List Inbox Recipients',
    successDescription: 'A list of InboxRecipients objects.',
  })
  .input(
    type({
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      inbox_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(InboxRecipientEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxRecipients = os
  .route({
    method: 'POST',
    path: '/inbox_recipients',
    tags: ['inbox_recipients'],
    summary: 'Create Inbox Recipient',
    description: 'Create Inbox Recipient',
    successStatus: 201,
    successDescription: 'The InboxRecipients object.',
  })
  .output(InboxRecipientEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
