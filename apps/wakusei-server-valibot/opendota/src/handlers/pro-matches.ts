import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      less_than_match_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
