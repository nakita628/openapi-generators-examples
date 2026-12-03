import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      match_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
