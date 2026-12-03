import { os } from '@orpc/server'
import * as z from 'zod'

export const getPriceguideIdTransactionsSummary = os
  .route({
    method: 'GET',
    path: '/priceguide/{id}/transactions/summary',
    tags: ['priceguide'],
    summary: 'Get a summary of transactions for a given price guide',
    description: 'Get a summary of transactions for a given price guide',
  })
  .input(
    z.object({
      id: z.string(),
      number_of_months: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(3)
        .exactOptional(),
      condition: z.string().default('used').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
