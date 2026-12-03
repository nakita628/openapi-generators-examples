import { os } from '@orpc/server'
import * as z from 'zod'
import { GameLinesSchema } from '../components'

export const getLines = os
  .route({
    method: 'GET',
    path: '/lines',
    tags: ['betting'],
    summary: 'Betting lines',
    description: 'Closing betting lines',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      gameId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2013),
        )
        .exactOptional(),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      seasonType: z.string().default('regular').exactOptional(),
      team: z.string().exactOptional(),
      home: z.string().exactOptional(),
      away: z.string().exactOptional(),
      conference: z.string().exactOptional(),
    }),
  )
  .output(z.array(GameLinesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
