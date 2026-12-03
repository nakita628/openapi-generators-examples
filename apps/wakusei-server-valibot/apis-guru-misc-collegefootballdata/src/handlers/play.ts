import { os } from '@orpc/server'
import * as v from 'valibot'
import { PlayStatSchema, PlayStatTypeSchema, PlayTypeSchema } from '../components'

export const getPlayStatTypes = os
  .route({
    method: 'GET',
    path: '/play/stat/types',
    tags: ['plays'],
    summary: 'Types of player play stats',
    description: 'Type of play stats',
    successDescription: 'successful operation',
  })
  .output(v.array(PlayStatTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayStats = os
  .route({
    method: 'GET',
    path: '/play/stats',
    tags: ['plays'],
    summary: 'Play stats by play',
    description: 'Gets player stats associated by play (limit 1000)',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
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
      team: v.optional(v.string()),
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
      athleteId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      statTypeId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      seasonType: v.optional(v.string()),
      conference: v.optional(v.string()),
    }),
  )
  .output(v.array(PlayStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlayTypes = os
  .route({
    method: 'GET',
    path: '/play/types',
    tags: ['plays'],
    summary: 'Play types',
    description: 'Types of plays',
    successDescription: 'successful operation',
  })
  .output(v.array(PlayTypeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
