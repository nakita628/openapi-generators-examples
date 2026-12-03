import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GamePPASchema,
  PlayerGamePPASchema,
  PlayerSeasonPPASchema,
  PredictedPointsSchema,
  TeamPPASchema,
} from '../components'

export const getPpaGames = os
  .route({
    method: 'GET',
    path: '/ppa/games',
    tags: ['metrics'],
    summary: 'Team Predicated Points Added (PPA/EPA) by game',
    description: 'Predicted Points Added (PPA) by game',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      ),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      excludeGarbageTime: z.stringbool().exactOptional(),
      seasonType: z.string().default('regular').exactOptional(),
    }),
  )
  .output(z.array(GamePPASchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaPlayersGames = os
  .route({
    method: 'GET',
    path: '/ppa/players/games',
    tags: ['metrics'],
    summary: 'Player Predicated Points Added (PPA/EPA) broken down by game',
    description: 'Predicted Points Added (PPA) by player game',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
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
      team: z.string().exactOptional(),
      position: z.string().exactOptional(),
      playerId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      threshold: z.string().exactOptional(),
      excludeGarbageTime: z.stringbool().exactOptional(),
      seasonType: z.string().default('regular').exactOptional(),
    }),
  )
  .output(z.array(PlayerGamePPASchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaPlayersSeason = os
  .route({
    method: 'GET',
    path: '/ppa/players/season',
    tags: ['metrics'],
    summary: 'Player Predicated Points Added (PPA/EPA) broken down by season',
    description: 'Predicted Points Added (PPA) by player season',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2013),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      position: z.string().exactOptional(),
      playerId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      threshold: z.string().exactOptional(),
      excludeGarbageTime: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(PlayerSeasonPPASchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaPredicted = os
  .route({
    method: 'GET',
    path: '/ppa/predicted',
    tags: ['metrics'],
    summary: 'Predicted Points (i.e. Expected Points or EP)',
    description: 'Predicted Points',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      down: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(4),
      ),
      distance: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(99),
      ),
    }),
  )
  .output(z.array(PredictedPointsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPpaTeams = os
  .route({
    method: 'GET',
    path: '/ppa/teams',
    tags: ['metrics'],
    summary: 'Predicted Points Added (PPA/EPA) data by team',
    description: 'Predicted Points Added (PPA)',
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
      excludeGarbageTime: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(TeamPPASchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
