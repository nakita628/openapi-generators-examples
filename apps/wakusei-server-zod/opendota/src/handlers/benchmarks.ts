import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      hero_id: z.string(),
      bracket: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      role: z.enum(['core', 'support']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
