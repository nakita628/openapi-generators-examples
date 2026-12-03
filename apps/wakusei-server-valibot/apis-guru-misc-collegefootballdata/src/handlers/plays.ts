import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      seasonType: v.optional(v.optional(v.string(), 'regular')),
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2001),
      ),
      week: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 16 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(16),
      ),
      team: v.optional(v.string()),
      offense: v.optional(v.string()),
      defense: v.optional(v.string()),
      conference: v.optional(v.string()),
      offenseConference: v.optional(v.string()),
      defenseConference: v.optional(v.string()),
      playType: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      classification: v.optional(v.string()),
    }),
  )
  .output(v.array(PlaySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
