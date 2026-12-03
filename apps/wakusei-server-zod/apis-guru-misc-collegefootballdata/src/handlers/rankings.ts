import { os } from '@orpc/server'
import * as z from 'zod'
import { RankingWeekSchema } from '../components'

export const getRankings = os
  .route({
    method: 'GET',
    path: '/rankings',
    tags: ['rankings'],
    summary: 'Historical polls and rankings',
    description: 'Poll rankings',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1936),
      ),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      seasonType: z.string().default('regular').exactOptional(),
    }),
  )
  .output(z.array(RankingWeekSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
