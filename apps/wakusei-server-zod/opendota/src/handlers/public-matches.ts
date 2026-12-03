import { os } from '@orpc/server'
import * as z from 'zod'

export const getPublicMatches = os
  .route({
    method: 'GET',
    path: '/publicMatches',
    tags: ['public matches'],
    summary: 'GET /publicMatches',
    description: 'Get list of randomly sampled public matches',
    successDescription: 'Success',
  })
  .input(
    z.object({
      less_than_match_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      min_rank: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      max_rank: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
