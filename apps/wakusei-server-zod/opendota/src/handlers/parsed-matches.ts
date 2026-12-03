import { os } from '@orpc/server'
import * as z from 'zod'

export const getParsedMatches = os
  .route({
    method: 'GET',
    path: '/parsedMatches',
    tags: ['parsed matches'],
    summary: 'GET /parsedMatches',
    description: 'Get list of parsed match IDs',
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
