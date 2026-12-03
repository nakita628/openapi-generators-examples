import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(z.string()))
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
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        )
        .exactOptional(),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      opponent: z.string().exactOptional(),
      excludeGarbageTime: z.stringbool().exactOptional(),
      seasonType: z.string().exactOptional(),
    }),
  )
  .output(z.array(AdvancedGameStatSchema))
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      startWeek: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      endWeek: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      seasonType: z.string().exactOptional(),
      category: z.string().exactOptional(),
    }),
  )
  .output(z.array(PlayerSeasonStatSchema))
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
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      startWeek: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      endWeek: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(TeamSeasonStatSchema))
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
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2001),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      excludeGarbageTime: z.stringbool().exactOptional(),
      startWeek: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      endWeek: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AdvancedSeasonStatSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
