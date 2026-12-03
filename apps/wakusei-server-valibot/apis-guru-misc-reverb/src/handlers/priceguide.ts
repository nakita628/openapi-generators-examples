import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPriceguideIdTransactionsSummary = os
  .route({
    method: 'GET',
    path: '/priceguide/{id}/transactions/summary',
    tags: ['priceguide'],
    summary: 'Get a summary of transactions for a given price guide',
    description: 'Get a summary of transactions for a given price guide',
  })
  .input(
    v.object({
      id: v.string(),
      number_of_months: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '3',
          ),
          v.metadata({ default: 3 }),
        ),
      ),
      condition: v.optional(v.optional(v.string(), 'used')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
