import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1869 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1869),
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
      division: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(v.array(GameSchema))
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2001),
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
      seasonType: v.optional(v.string()),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
      mediaType: v.optional(v.string()),
      classification: v.optional(v.string()),
    }),
  )
  .output(v.array(GameMediaSchema))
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2001),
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
      conference: v.optional(v.string()),
      category: v.optional(v.string()),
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
    }),
  )
  .output(v.array(PlayerGameSchema))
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 2001 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(2001),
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
      conference: v.optional(v.string()),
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
      classification: v.optional(v.string()),
    }),
  )
  .output(v.array(TeamGameSchema))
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
      seasonType: v.optional(v.string()),
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
      classification: v.optional(v.string()),
    }),
  )
  .output(v.array(GameWeatherSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
