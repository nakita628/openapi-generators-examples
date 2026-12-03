import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1936 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1936),
      ),
      week: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(16),
        ),
      ),
      seasonType: v.optional(v.optional(v.string(), 'regular')),
    }),
  )
  .output(v.array(RankingWeekSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
