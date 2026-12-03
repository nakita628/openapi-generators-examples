import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      gameId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2013 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2013),
        ),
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
      team: v.optional(v.string()),
      home: v.optional(v.string()),
      away: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(GameLinesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
