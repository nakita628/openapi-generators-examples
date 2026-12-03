import { os } from '@orpc/server'
import * as z from 'zod'

export const getPeersList = os
  .route({
    method: 'GET',
    path: '/peers/list',
    tags: ['peerDetection'],
    summary: 'Lists known peers sorted by block height',
  })
  .input(
    z.object({
      unreachable: z.stringbool().default(false).exactOptional(),
      closedApi: z.stringbool().default(false).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
