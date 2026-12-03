import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['teams'],
    summary: 'GET /teams',
    description: 'Get team data',
    successDescription: 'Success',
  })
  .input(
    v.object({
      page: v.optional(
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamId = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}',
    description: 'Get data for a team',
    successDescription: 'Success',
  })
  .input(
    v.object({
      team_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdMatches = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}/matches',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}/matches',
    description: 'Get matches for a team',
    successDescription: 'Success',
  })
  .input(
    v.object({
      team_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdPlayers = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}/players',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}/players',
    description: 'Get players who have played for a team',
    successDescription: 'Success',
  })
  .input(
    v.object({
      team_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTeamIdHeroes = os
  .route({
    method: 'GET',
    path: '/teams/{team_id}/heroes',
    tags: ['teams'],
    summary: 'GET /teams/{team_id}/heroes',
    description: 'Get heroes for a team',
    successDescription: 'Success',
  })
  .input(
    v.object({
      team_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
