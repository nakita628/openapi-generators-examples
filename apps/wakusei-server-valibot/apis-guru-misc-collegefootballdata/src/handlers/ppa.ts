import { os } from '@orpc/server'
import * as v from 'valibot'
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
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
      excludeGarbageTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      seasonType: v.optional(v.optional(v.string(), 'regular')),
    }),
  )
  .output(v.array(GamePPASchema))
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
      position: v.optional(v.string()),
      playerId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      threshold: v.optional(v.string()),
      excludeGarbageTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      seasonType: v.optional(v.optional(v.string(), 'regular')),
    }),
  )
  .output(v.array(PlayerGamePPASchema))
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
      team: v.optional(v.string()),
      conference: v.optional(v.string()),
      position: v.optional(v.string()),
      playerId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      threshold: v.optional(v.string()),
      excludeGarbageTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(PlayerSeasonPPASchema))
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
    v.object({
      down: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(4),
      ),
      distance: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 99 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(99),
      ),
    }),
  )
  .output(v.array(PredictedPointsSchema))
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
      excludeGarbageTime: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(TeamPPASchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
