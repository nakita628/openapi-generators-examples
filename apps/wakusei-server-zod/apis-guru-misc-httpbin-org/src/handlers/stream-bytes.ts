import { os } from '@orpc/server'
import * as z from 'zod'

export const getStreamBytesN = os
  .route({
    method: 'GET',
    path: '/stream-bytes/{n}',
    tags: ['Dynamic data'],
    summary: 'Streams n random bytes generated with given seed, at given chunk size per packet.',
    successDescription: 'Bytes.',
  })
  .input(
    z.object({
      n: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
