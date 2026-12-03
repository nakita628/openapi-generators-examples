import { os } from '@orpc/server'
import * as v from 'valibot'

export const getRangeNumbytes = os
  .route({
    method: 'GET',
    path: '/range/{numbytes}',
    tags: ['Dynamic data'],
    summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
    successDescription: 'Bytes.',
  })
  .input(
    v.object({
      numbytes: v.pipe(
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
