import { os } from '@orpc/server'
import { type } from 'arktype'
import { InboxRegistrationEntitySchema } from '../components'

export const getInboxRegistrations = os
  .route({
    method: 'GET',
    path: '/inbox_registrations',
    tags: ['inbox_registrations'],
    summary: 'List Inbox Registrations',
    description: 'List Inbox Registrations',
    successDescription: 'A list of InboxRegistrations objects.',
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
      'folder_behavior_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(InboxRegistrationEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
