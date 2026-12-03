import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBenchmarks = os
  .route({
    method: 'GET',
    path: '/benchmarks',
    tags: ['benchmarks'],
    summary: 'GET /benchmarks',
    description: 'Benchmarks of average stat values for a hero',
    successDescription: 'Success',
  })
  .input(
    v.object({
      hero_id: v.string(),
      bracket: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      role: v.optional(v.picklist(['core', 'support'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
