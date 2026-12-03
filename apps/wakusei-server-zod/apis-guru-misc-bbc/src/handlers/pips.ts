import { os } from '@orpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

export const getPips = os
  .route({
    method: 'GET',
    path: '/pips',
    tags: ['feeds'],
    summary: 'Look inside pips entities',
    description: 'Look inside pips entities',
    successDescription: 'Nitro response',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(10)
        .exactOptional(),
      q: z.string().exactOptional(),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
