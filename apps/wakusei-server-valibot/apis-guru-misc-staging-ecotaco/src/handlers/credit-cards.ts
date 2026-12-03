import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
