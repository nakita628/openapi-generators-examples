import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
