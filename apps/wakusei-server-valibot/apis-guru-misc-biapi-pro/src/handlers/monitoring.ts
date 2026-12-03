import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMonitoring = os
  .route({
    method: 'GET',
    path: '/monitoring',
    tags: ['Administration'],
    summary: 'get performances stats on this instance',
    successDescription: 'standard HTTP response',
  })
  .input(
    v.object({
      period: v.optional(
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
