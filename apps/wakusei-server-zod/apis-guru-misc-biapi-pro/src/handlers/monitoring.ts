import { os } from '@orpc/server'
import * as z from 'zod'

export const getMonitoring = os
  .route({
    method: 'GET',
    path: '/monitoring',
    tags: ['Administration'],
    summary: 'get performances stats on this instance',
    successDescription: 'standard HTTP response',
  })
  .input(
    z.object({
      period: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
