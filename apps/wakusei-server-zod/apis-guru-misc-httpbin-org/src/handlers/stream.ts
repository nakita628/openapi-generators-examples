import { os } from '@orpc/server'
import * as z from 'zod'

export const getStreamN = os
  .route({
    method: 'GET',
    path: '/stream/{n}',
    tags: ['Dynamic data'],
    summary: 'Stream n JSON responses',
    successDescription: 'Streamed JSON responses.',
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
