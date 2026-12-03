import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlayWPSchema, PregameWPSchema } from '../components'

export const getMetricsWp = os
  .route({
    method: 'GET',
    path: '/metrics/wp',
    tags: ['metrics'],
    summary: 'Win probability chart data',
    description: 'Win probability data',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      gameId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(PlayWPSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMetricsWpPregame = os
  .route({
    method: 'GET',
    path: '/metrics/wp/pregame',
    tags: ['metrics'],
    summary: 'Pregame win probability data',
    description: 'Pregame win probabilities',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2001 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2001),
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
      team: v.optional(v.string()),
      seasonType: v.optional(v.string()),
    }),
  )
  .output(v.array(PregameWPSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
