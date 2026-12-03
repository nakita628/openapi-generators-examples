import { os } from '@orpc/server'
import { type } from 'arktype'

export const getCreditCards = os
  .route({
    method: 'GET',
    path: '/credit_cards',
    tags: ['CreditCards'],
    summary: 'List all CreditCards for the current User',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCreditCardsId = os
  .route({
    method: 'GET',
    path: '/credit_cards/{id}',
    tags: ['CreditCards'],
    summary: 'Get a CreditCard',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
