import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPriceguideIdTransactionsSummary = os
  .route({
    method: 'GET',
    path: '/priceguide/{id}/transactions/summary',
    tags: ['priceguide'],
    summary: 'Get a summary of transactions for a given price guide',
    description: 'Get a summary of transactions for a given price guide',
  })
  .input(
    type({
      id: type('string'),
      'number_of_months?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'condition?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
