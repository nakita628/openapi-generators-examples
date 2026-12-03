import { os } from '@orpc/server'
import * as z from 'zod'

export const getTopPlayers = os
  .route({
    method: 'GET',
    path: '/topPlayers',
    tags: ['top players'],
    summary: 'GET /topPlayers',
    description: 'Get list of highly ranked players',
    successDescription: 'Success',
  })
  .input(
    z.object({
      turbo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
