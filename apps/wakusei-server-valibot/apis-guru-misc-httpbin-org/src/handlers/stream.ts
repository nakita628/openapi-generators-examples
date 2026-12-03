import { os } from '@orpc/server'
import * as v from 'valibot'

export const getStreamN = os
  .route({
    method: 'GET',
    path: '/stream/{n}',
    tags: ['Dynamic data'],
    summary: 'Stream n JSON responses',
    successDescription: 'Streamed JSON responses.',
  })
  .input(
    v.object({
      n: v.pipe(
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
