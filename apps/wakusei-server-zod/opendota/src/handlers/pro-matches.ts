import { os } from '@orpc/server'
import * as z from 'zod'

export const getProMatches = os
  .route({
    method: 'GET',
    path: '/proMatches',
    tags: ['pro matches'],
    summary: 'GET /proMatches',
    description: 'Get list of pro matches',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
