import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountLineItemEntitySchema } from '../components'

export const getPayments = os
  .route({
    method: 'GET',
    path: '/payments',
    tags: ['payments'],
    summary: 'List Payments',
    description: 'List Payments',
    successDescription: 'A list of Payments objects.',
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
    }),
  )
  .output(type(AccountLineItemEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPaymentsId = os
  .route({
    method: 'GET',
    path: '/payments/{id}',
    tags: ['payments'],
    summary: 'Show Payment',
    description: 'Show Payment',
    successDescription: 'The Payments object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(AccountLineItemEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
