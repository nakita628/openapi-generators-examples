import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1Games = os
  .route({
    method: 'GET',
    path: '/api/v1/games',
    tags: ['games'],
    summary: 'all games (example parameters)',
    description: 'all games (example parameters)',
  })
  .input(
    v.object({
      'seasons[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018'] }))),
      'team_ids[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Games32881 = os
  .route({
    method: 'GET',
    path: '/api/v1/games/32881',
    tags: ['games'],
    summary: 'specific game',
    description: 'specific game',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Players = os
  .route({
    method: 'GET',
    path: '/api/v1/players',
    tags: ['players'],
    summary: 'all players (search)',
    description: 'all players (search)',
  })
  .input(v.object({ search: v.optional(v.pipe(v.string(), v.metadata({ examples: ['lebron'] }))) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Players237 = os
  .route({
    method: 'GET',
    path: '/api/v1/players/237',
    tags: ['players'],
    summary: 'specific player',
    description: 'specific player',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Stats = os
  .route({
    method: 'GET',
    path: '/api/v1/stats',
    tags: ['stats'],
    summary: 'all stats (example parameters)',
    description: 'all stats (example parameters)',
  })
  .input(
    v.object({
      'season[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['2018'] }))),
      'player_ids[]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['237'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Teams = os
  .route({
    method: 'GET',
    path: '/api/v1/teams',
    tags: ['teams'],
    summary: 'all teams',
    description: 'all teams',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Teams1 = os
  .route({
    method: 'GET',
    path: '/api/v1/teams/1',
    tags: ['teams'],
    summary: 'specific team',
    description: 'specific team',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
