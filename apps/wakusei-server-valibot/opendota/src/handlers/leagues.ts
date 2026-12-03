import { os } from '@orpc/server'
import * as v from 'valibot'

export const getLeagues = os
  .route({
    method: 'GET',
    path: '/leagues',
    tags: ['leagues'],
    summary: 'GET /leagues',
    description: 'Get league data',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeaguesLeagueId = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id}',
    tags: ['leagues'],
    summary: 'GET /leagues/{league_id}',
    description: 'Get data for a league',
    successDescription: 'Success',
  })
  .input(
    v.object({
      league_id: v.pipe(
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

export const getLeaguesLeagueIdMatches = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id}/matches',
    tags: ['leagues'],
    summary: 'GET /leagues/{league_id}/matches',
    description: 'Get matches for a league (excluding amateur leagues)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      league_id: v.pipe(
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

export const getLeaguesLeagueIdMatchIds = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id}/matchIds',
    tags: ['leagues'],
    summary: 'GET /leagues/{league_id}/matchIds',
    description: 'Get match IDs for a league (including amateur leagues)',
    successDescription: 'Success',
  })
  .input(
    v.object({
      league_id: v.pipe(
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

export const getLeaguesLeagueIdTeams = os
  .route({
    method: 'GET',
    path: '/leagues/{league_id}/teams',
    tags: ['leagues'],
    summary: 'GET /leagues/{league_id}/teams',
    description: 'Get teams for a league',
    successDescription: 'Success',
  })
  .input(
    v.object({
      league_id: v.pipe(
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
