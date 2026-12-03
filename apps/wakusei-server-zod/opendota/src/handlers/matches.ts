import { os } from '@orpc/server'
import * as z from 'zod'

export const getMatchesMatchId = os
  .route({
    method: 'GET',
    path: '/matches/{match_id}',
    tags: ['matches'],
    summary: 'GET /matches/{match_id}',
    description: 'Match data',
    successDescription: 'Success',
  })
  .input(
    z.object({
      match_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
