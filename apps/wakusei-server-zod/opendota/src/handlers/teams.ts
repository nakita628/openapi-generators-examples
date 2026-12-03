import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      team_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      team_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      team_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      team_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
