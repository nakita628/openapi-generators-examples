import { os } from '@orpc/server'
import * as z from 'zod'

export const getTunnelauth = os
  .route({
    method: 'GET',
    path: '/tunnelauth',
    tags: ['Authentication'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string().exactOptional(),
      cluster: z.string().exactOptional(),
      name: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pb: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTunnelauth = os
  .route({
    method: 'POST',
    path: '/tunnelauth',
    tags: ['Authentication'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      op: z.string().exactOptional(),
      id: z.string().exactOptional(),
      cluster: z.string().exactOptional(),
      name: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
