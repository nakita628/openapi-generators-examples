import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBytesN = os
  .route({
    method: 'GET',
    path: '/bytes/{n}',
    tags: ['Dynamic data'],
    summary: 'Returns n random bytes generated with given seed',
    successDescription: 'Bytes.',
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
