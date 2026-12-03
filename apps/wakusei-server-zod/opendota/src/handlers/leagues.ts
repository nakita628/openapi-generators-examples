import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      league_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      league_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      league_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      league_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
