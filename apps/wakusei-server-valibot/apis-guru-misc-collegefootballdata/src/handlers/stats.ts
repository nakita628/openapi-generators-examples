import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdvancedGameStatSchema,
  AdvancedSeasonStatSchema,
  PlayerSeasonStatSchema,
  TeamSeasonStatSchema,
} from '../components'

export const getStatsCategories = os
  .route({
    method: 'GET',
    path: '/stats/categories',
    tags: ['stats'],
    summary: 'Team stat categories',
    description: 'Stat category list',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsGameAdvanced = os
  .route({
    method: 'GET',
    path: '/stats/game/advanced',
    tags: ['stats'],
    summary: 'Advanced team metrics by game',
    description: 'Advanced team game stats',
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
      opponent: v.optional(v.string()),
      excludeGarbageTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      seasonType: v.optional(v.string()),
    }),
  )
  .output(v.array(AdvancedGameStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsPlayerSeason = os
  .route({
    method: 'GET',
    path: '/stats/player/season',
    tags: ['players'],
    summary: 'Player stats by season',
    description: 'Season player stats',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
      startWeek: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      endWeek: v.optional(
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
      category: v.optional(v.string()),
    }),
  )
  .output(v.array(PlayerSeasonStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsSeason = os
  .route({
    method: 'GET',
    path: '/stats/season',
    tags: ['stats'],
    summary: 'Team statistics by season',
    description: 'Team season stats',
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
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
      startWeek: v.optional(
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
      endWeek: v.optional(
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
    }),
  )
  .output(v.array(TeamSeasonStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStatsSeasonAdvanced = os
  .route({
    method: 'GET',
    path: '/stats/season/advanced',
    tags: ['stats'],
    summary: 'Advanced team metrics by season',
    description: 'Advanced team season stats',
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
      team: v.optional(v.string()),
      excludeGarbageTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      startWeek: v.optional(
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
      endWeek: v.optional(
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
    }),
  )
  .output(v.array(AdvancedSeasonStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
