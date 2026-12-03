import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GameMediaSchema,
  GameSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
} from '../components'

export const getGames = os
  .route({
    method: 'GET',
    path: '/games',
    tags: ['games'],
    summary: 'Games and results',
    description: 'Get game results',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1869),
      ),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      seasonType: z.string().default('regular').exactOptional(),
      team: z.string().exactOptional(),
      home: z.string().exactOptional(),
      away: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      division: z.string().exactOptional(),
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(GameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesMedia = os
  .route({
    method: 'GET',
    path: '/games/media',
    tags: ['games'],
    summary: 'Game media information and schedules',
    description: 'Game media information (TV, radio, etc)',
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
      seasonType: z.string().exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      mediaType: z.string().exactOptional(),
      classification: z.string().exactOptional(),
    }),
  )
  .output(z.array(GameMediaSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesPlayers = os
  .route({
    method: 'GET',
    path: '/games/players',
    tags: ['games'],
    summary: 'Player game stats',
    description: 'Player stats broken down by game',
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
      seasonType: z.string().default('regular').exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      category: z.string().exactOptional(),
      gameId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(PlayerGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesTeams = os
  .route({
    method: 'GET',
    path: '/games/teams',
    tags: ['games'],
    summary: 'Team game stats',
    description: 'Team stats broken down by game',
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
      seasonType: z.string().default('regular').exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      gameId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      classification: z.string().exactOptional(),
    }),
  )
  .output(z.array(TeamGameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGamesWeather = os
  .route({
    method: 'GET',
    path: '/games/weather',
    tags: ['games'],
    summary: 'Game weather information (Patreon only)',
    description: 'Weather information for the hour of kickoff',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      gameId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
      seasonType: z.string().exactOptional(),
      team: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      classification: z.string().exactOptional(),
    }),
  )
  .output(z.array(GameWeatherSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
