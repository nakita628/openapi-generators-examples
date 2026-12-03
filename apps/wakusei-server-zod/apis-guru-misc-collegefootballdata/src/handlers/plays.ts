import { os } from '@orpc/server'
import * as z from 'zod'
import { PlaySchema } from '../components'

export const getPlays = os
  .route({
    method: 'GET',
    path: '/plays',
    tags: ['plays'],
    summary: 'Play by play data',
    description: 'Get play data and results',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      seasonType: z.string().default('regular').exactOptional(),
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      ),
      week: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(16),
      ),
      team: z.string().exactOptional(),
      offense: z.string().exactOptional(),
      defense: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      offenseConference: z.string().exactOptional(),
      defenseConference: z.string().exactOptional(),
      playType: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      classification: z.string().exactOptional(),
    }),
  )
  .output(z.array(PlaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
